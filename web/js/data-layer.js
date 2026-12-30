/**
 * ENVORA — Client-Side Data Layer Boundary (ThingSpeak-Only Architecture)
 * Architecture: Sensors (BME280, MQ-135, INMP441) -> ESP32 DevKit V1 -> Wi-Fi -> ThingSpeak -> ENVORA Website
 *
 * Responsibilities:
 * - Single point of access for telemetry, status, connectivity, and historical feeds from ThingSpeak.
 * - Enforces the strict 5-parameter data contract (zero PM / AQI).
 * - Uses public read-only ThingSpeak channel access in production (zero private keys in browser).
 * - Implements 15-second in-memory caching adhering to ThingSpeak free-tier rate limits.
 * - Preserves ESP32-reported status (NORMAL / WARNING) from ThingSpeak `status` field (&status=true).
 * - Computes connectivity strictly from created_at age (0–120s ONLINE, 121–300s STALE, >300s OFFLINE, invalid UNAVAILABLE).
 * - Strict null-safety (never replaces missing readings with 0 or fabricates timestamps).
 * - Controlled DEMO fallback when ThingSpeak is unconfigured or unreachable.
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EnvoraDataLayer = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Strict 5-parameter schema identifiers
  var PARAMETERS = Object.freeze({
    TEMPERATURE: 'temperature',
    HUMIDITY: 'humidity',
    PRESSURE: 'pressure',
    GAS_RESPONSE: 'gas_response',
    NOISE: 'noise'
  });

  // Locked cache & polling TTL: 15 seconds (ThingSpeak free-tier minimum)
  var CACHE_TTL_MS = 15000;

  // Connectivity thresholds (seconds since latest valid ThingSpeak created_at)
  var ONLINE_MAX_SEC = 120;
  var STALE_MAX_SEC = 300;

  // Runtime In-Memory Configuration (public read-only Channel ID only; zero secret keys in browser)
  var _config = {
    thingspeakChannelId: '',
    mode: 'DEMO',
    pollIntervalMs: CACHE_TTL_MS,
    onlineMaxSec: ONLINE_MAX_SEC,
    staleMaxSec: STALE_MAX_SEC
  };

  if (typeof window !== 'undefined' && window.ENVORA_CONFIG) {
    _config.thingspeakChannelId = window.ENVORA_CONFIG.thingspeakChannelId || '';
    _config.mode = window.ENVORA_CONFIG.mode === 'LIVE' ? 'LIVE' : 'DEMO';
    if (typeof window.ENVORA_CONFIG.pollIntervalMs === 'number' && window.ENVORA_CONFIG.pollIntervalMs >= CACHE_TTL_MS) {
      _config.pollIntervalMs = window.ENVORA_CONFIG.pollIntervalMs;
    }
    if (typeof window.ENVORA_CONFIG.onlineMaxSec === 'number') {
      _config.onlineMaxSec = window.ENVORA_CONFIG.onlineMaxSec;
    }
    if (typeof window.ENVORA_CONFIG.staleMaxSec === 'number') {
      _config.staleMaxSec = window.ENVORA_CONFIG.staleMaxSec;
    }
  }

  // In-Memory Cache Store
  var _cache = {};

  // Deterministic DEMO sample fixtures representing nominal campus conditions.
  // NOTE: timestamp is intentionally null and online is false so DEMO mode NEVER
  // fabricates ThingSpeak created_at timestamps or claims real ESP32 connectivity.
  var NOMINAL_LATEST_FIXTURE = Object.freeze({
    timestamp: null,         // No ThingSpeak created_at in DEMO mode
    sampleReferenceTime: '2026-11-20T14:32:00Z',
    temperature: 24.8,       // °C (BME280, field1)
    humidity: 61.0,          // % RH (BME280, field2)
    pressure: 1013.2,        // hPa (BME280, field3)
    gas_response: 469,       // raw ADC (MQ-135, field4)
    noise: 48.0,             // Sound RMS Relative (INMP441, field5 — uncalibrated)
    status: 'NORMAL',        // Sample status (DEMO fixture)
    statusSource: 'DEMO_FIXTURE',
    availability: {
      temperature: true,
      humidity: true,
      pressure: true,
      gas_response: true,
      noise: true
    },
    connectivity: 'DEMO',
    freshness: 'DEMO',
    online: false,
    ageSec: null,
    isDemo: true,
    mode: 'DEMO',
    source: 'DEMO',
    error: null
  });

  // Deterministic historical DEMO fixtures (15 sequential records)
  var DETERMINISTIC_HISTORICAL_FIXTURE = [
    { timestamp: '2026-11-20T11:00:00Z', temperature: 23.5, humidity: 64.0, pressure: 1012.8, gas_response: 420, noise: 46.2, status: 'NORMAL' },
    { timestamp: '2026-11-20T11:15:00Z', temperature: 23.7, humidity: 63.5, pressure: 1012.9, gas_response: 428, noise: 47.1, status: 'NORMAL' },
    { timestamp: '2026-11-20T11:30:00Z', temperature: 23.9, humidity: 63.0, pressure: 1013.0, gas_response: 435, noise: 45.8, status: 'NORMAL' },
    { timestamp: '2026-11-20T11:45:00Z', temperature: 24.1, humidity: 62.5, pressure: 1013.0, gas_response: 447, noise: 48.0, status: 'NORMAL' },
    { timestamp: '2026-11-20T12:00:00Z', temperature: 24.3, humidity: 62.0, pressure: 1013.1, gas_response: 456, noise: 52.4, status: 'NORMAL' },
    { timestamp: '2026-11-20T12:15:00Z', temperature: 24.5, humidity: 61.8, pressure: 1013.1, gas_response: 469, noise: 49.3, status: 'NORMAL' },
    { timestamp: '2026-11-20T12:30:00Z', temperature: 24.6, humidity: 61.5, pressure: 1013.2, gas_response: 471, noise: 50.1, status: 'NORMAL' },
    { timestamp: '2026-11-20T12:45:00Z', temperature: 24.7, humidity: 61.2, pressure: 1013.2, gas_response: 478, noise: 47.8, status: 'NORMAL' },
    { timestamp: '2026-11-20T13:00:00Z', temperature: 24.8, humidity: 61.0, pressure: 1013.2, gas_response: 486, noise: 48.5, status: 'NORMAL' },
    { timestamp: '2026-11-20T13:15:00Z', temperature: 24.8, humidity: 61.0, pressure: 1013.3, gas_response: 493, noise: 47.2, status: 'NORMAL' },
    { timestamp: '2026-11-20T13:30:00Z', temperature: 24.9, humidity: 60.8, pressure: 1013.3, gas_response: 501, noise: 51.0, status: 'NORMAL' },
    { timestamp: '2026-11-20T13:45:00Z', temperature: 25.0, humidity: 60.5, pressure: 1013.2, gas_response: 508, noise: 49.6, status: 'NORMAL' },
    { timestamp: '2026-11-20T14:00:00Z', temperature: 25.0, humidity: 60.4, pressure: 1013.2, gas_response: 512, noise: 48.8, status: 'NORMAL' },
    { timestamp: '2026-11-20T14:15:00Z', temperature: 24.9, humidity: 60.7, pressure: 1013.2, gas_response: 519, noise: 47.9, status: 'NORMAL' },
    { timestamp: '2026-11-20T14:30:00Z', temperature: 24.8, humidity: 61.0, pressure: 1013.2, gas_response: 524, noise: 48.0, status: 'NORMAL' }
  ];

  function getCached(key) {
    var entry = _cache[key];
    if (entry && (Date.now() - entry.time < _config.pollIntervalMs)) {
      return entry.data;
    }
    return null;
  }

  function setCached(key, data) {
    _cache[key] = {
      time: Date.now(),
      data: data
    };
  }

  function clearCache() {
    _cache = {};
  }

  function parseSensorNumber(val) {
    if (val === null || val === undefined || val === '') return null;
    var num = parseFloat(val);
    return isNaN(num) || !isFinite(num) ? null : num;
  }

  /**
   * Normalizes ESP32-reported ThingSpeak `status` field strictly to 'NORMAL', 'WARNING', or null.
   */
  function normalizeStatus(rawStatus) {
    if (typeof rawStatus !== 'string') return null;
    var cleaned = rawStatus.trim().toUpperCase();
    if (cleaned === 'NORMAL' || cleaned === 'WARNING') {
      return cleaned;
    }
    return null;
  }

  /**
   * Derives device connectivity strictly from feed created_at timestamp age.
   *   0–120s   : ONLINE  (freshness: 'LIVE', online: true)
   *   121–300s : STALE   (freshness: 'STALE', online: false)
   *   >300s    : OFFLINE (freshness: 'OFFLINE', online: false)
   *   missing / invalid : UNAVAILABLE (freshness: 'UNAVAILABLE', online: false)
   */
  function computeConnectivity(timestampStr, nowMs) {
    if (timestampStr === null || timestampStr === undefined || timestampStr === '') {
      return { connectivity: 'UNAVAILABLE', freshness: 'UNAVAILABLE', online: false, ageSec: null, isoTimestamp: null };
    }

    var parsedMs = Date.parse(timestampStr);
    if (isNaN(parsedMs)) {
      return { connectivity: 'UNAVAILABLE', freshness: 'UNAVAILABLE', online: false, ageSec: null, isoTimestamp: null };
    }

    var refNow = (typeof nowMs === 'number' && !isNaN(nowMs)) ? nowMs : Date.now();
    var ageSec = Math.max(0, Math.floor((refNow - parsedMs) / 1000));
    var isoTimestamp = new Date(parsedMs).toISOString();

    if (ageSec <= _config.onlineMaxSec) {
      return { connectivity: 'ONLINE', freshness: 'LIVE', online: true, ageSec: ageSec, isoTimestamp: isoTimestamp };
    }
    if (ageSec <= _config.staleMaxSec) {
      return { connectivity: 'STALE', freshness: 'STALE', online: false, ageSec: ageSec, isoTimestamp: isoTimestamp };
    }
    return { connectivity: 'OFFLINE', freshness: 'OFFLINE', online: false, ageSec: ageSec, isoTimestamp: isoTimestamp };
  }

  /**
   * Normalizes a raw ThingSpeak feed record into the authoritative 5-parameter contract.
   * Field Mapping (docs/07 §1):
   *   field1 -> temperature        (Temperature, °C)
   *   field2 -> humidity           (Humidity, %)
   *   field3 -> pressure           (Pressure, hPa)
   *   field4 -> gas_response       (MQ135_Raw_Response, 0–4095 raw ADC)
   *   field5 -> noise              (Sound_RMS_Relative, uncalibrated rel RMS)
   *   status -> status             ('NORMAL' | 'WARNING', ESP32-authoritative)
   */
  function normalizeThingSpeakRecord(feed, nowMs) {
    if (!feed || typeof feed !== 'object') return null;

    var temp = parseSensorNumber(feed.field1);
    var hum = parseSensorNumber(feed.field2);
    var press = parseSensorNumber(feed.field3);
    var gas = parseSensorNumber(feed.field4);
    var noise = parseSensorNumber(feed.field5);
    var status = normalizeStatus(feed.status);
    var conn = computeConnectivity(feed.created_at, nowMs);

    return {
      timestamp: conn.isoTimestamp,
      temperature: temp,
      humidity: hum,
      pressure: press,
      gas_response: gas,
      noise: noise,
      status: status,
      statusSource: status ? 'ESP32_THINGSPEAK' : 'UNAVAILABLE',
      availability: {
        temperature: temp !== null,
        humidity: hum !== null,
        pressure: press !== null,
        gas_response: gas !== null,
        noise: noise !== null
      },
      connectivity: conn.connectivity,
      freshness: conn.freshness,
      online: conn.online,
      ageSec: conn.ageSec,
      isDemo: false,
      mode: 'LIVE',
      source: 'THINGSPEAK',
      error: null
    };
  }

  function safeFetch(url, options) {
    var fetchFn = null;
    if (typeof fetch === 'function') {
      fetchFn = fetch;
    } else if (typeof global !== 'undefined' && typeof global.fetch === 'function') {
      fetchFn = global.fetch;
    }

    if (!fetchFn) {
      return Promise.reject(new Error('Fetch API is unavailable in current runtime environment.'));
    }

    return fetchFn(url, options || {});
  }

  function buildFeedsUrl(resultsCount) {
    var channelId = encodeURIComponent(_config.thingspeakChannelId);
    return 'https://api.thingspeak.com/channels/' + channelId + '/feeds.json?results=' + resultsCount + '&status=true';
  }

  /**
   * Fetches latest single feed entry + ESP32 status from public read-only ThingSpeak channel.
   */
  function fetchThingSpeakLatest() {
    if (!_config.thingspeakChannelId) {
      return Promise.reject(new Error('ThingSpeak Channel ID is not configured.'));
    }

    return safeFetch(buildFeedsUrl(1))
      .then(function (res) {
        if (!res.ok) {
          throw new Error('ThingSpeak HTTP error ' + res.status);
        }
        return res.json();
      })
      .then(function (json) {
        if (!json || !json.feeds || !Array.isArray(json.feeds) || json.feeds.length === 0) {
          throw new Error('ThingSpeak channel returned no feed entries.');
        }
        var latestFeed = json.feeds[json.feeds.length - 1];
        return normalizeThingSpeakRecord(latestFeed);
      });
  }

  /**
   * Fetches historical time-series feeds (+ status) from public read-only ThingSpeak channel.
   */
  function fetchThingSpeakHistorical(parameter, windowKey) {
    if (!_config.thingspeakChannelId) {
      return Promise.reject(new Error('ThingSpeak Channel ID is not configured.'));
    }

    var resultsCount = 96; // default 24h window
    if (windowKey === '7D') resultsCount = 672;
    if (windowKey === '30D') resultsCount = 2880;

    return safeFetch(buildFeedsUrl(resultsCount))
      .then(function (res) {
        if (!res.ok) {
          throw new Error('ThingSpeak HTTP error ' + res.status);
        }
        return res.json();
      })
      .then(function (json) {
        if (!json || !json.feeds || !Array.isArray(json.feeds)) {
          throw new Error('Malformed ThingSpeak feeds payload.');
        }

        var normalizedList = [];
        for (var i = 0; i < json.feeds.length; i++) {
          var rec = normalizeThingSpeakRecord(json.feeds[i]);
          if (rec && rec.timestamp !== null && rec[parameter] !== null) {
            normalizedList.push({
              timestamp: rec.timestamp,
              value: rec[parameter],
              status: rec.status
            });
          }
        }
        return normalizedList;
      });
  }

  /**
   * Public: Retrieves latest telemetry + ESP32 status + timestamp connectivity.
   */
  function getLatestTelemetry() {
    var cacheKey = 'telemetry_latest';

    if (_config.mode !== 'LIVE' || !_config.thingspeakChannelId) {
      return Promise.resolve(Object.assign({}, NOMINAL_LATEST_FIXTURE));
    }

    var cached = getCached(cacheKey);
    if (cached) {
      // Re-evaluate connectivity age dynamically on cached records
      var recheck = computeConnectivity(cached.timestamp);
      return Promise.resolve(Object.assign({}, cached, {
        connectivity: recheck.connectivity,
        freshness: recheck.freshness,
        online: recheck.online,
        ageSec: recheck.ageSec
      }));
    }

    return fetchThingSpeakLatest().then(function (normalized) {
      setCached(cacheKey, normalized);
      return Object.assign({}, normalized);
    }).catch(function (err) {
      if (_cache[cacheKey] && _cache[cacheKey].data) {
        var cachedRec = Object.assign({}, _cache[cacheKey].data);
        var recheckCached = computeConnectivity(cachedRec.timestamp);
        cachedRec.connectivity = recheckCached.connectivity === 'ONLINE' ? 'STALE' : recheckCached.connectivity;
        cachedRec.freshness = recheckCached.freshness === 'LIVE' ? 'STALE' : recheckCached.freshness;
        cachedRec.online = false;
        cachedRec.ageSec = recheckCached.ageSec;
        cachedRec.isDemo = false;
        cachedRec.error = err.message;
        return cachedRec;
      }

      var fallback = Object.assign({}, NOMINAL_LATEST_FIXTURE);
      fallback.timestamp = null;
      fallback.ageSec = null;
      fallback.freshness = 'UNAVAILABLE';
      fallback.connectivity = 'UNAVAILABLE';
      fallback.online = false;
      fallback.isDemo = true;
      fallback.mode = 'LIVE';
      fallback.source = 'DEMO_FALLBACK';
      fallback.statusSource = 'DEMO_FALLBACK';
      fallback.error = err.message;
      return fallback;
    });
  }

  /**
   * Public: Retrieves historical time-series records for a specific parameter from ThingSpeak.
   */
  function getHistoricalFeeds(parameter, windowKey) {
    var validParams = Object.values(PARAMETERS);
    if (validParams.indexOf(parameter) === -1) {
      return Promise.reject(new Error('Invalid parameter: ' + parameter + '. Only the 5 approved parameters are supported.'));
    }

    var winKey = windowKey || '24H';
    var cacheKey = 'hist_' + parameter + '_' + winKey;

    if (_config.mode !== 'LIVE' || !_config.thingspeakChannelId) {
      var demoSeries = DETERMINISTIC_HISTORICAL_FIXTURE.map(function (item) {
        return {
          timestamp: item.timestamp,
          value: item[parameter],
          status: item.status
        };
      });
      return Promise.resolve(demoSeries);
    }

    var cached = getCached(cacheKey);
    if (cached) {
      return Promise.resolve(cached.slice());
    }

    return fetchThingSpeakHistorical(parameter, winKey).then(function (series) {
      setCached(cacheKey, series);
      return series.slice();
    }).catch(function () {
      if (_cache[cacheKey] && _cache[cacheKey].data) {
        return _cache[cacheKey].data.slice();
      }

      // In LIVE mode with unreachable ThingSpeak and no cached history, return []
      // so charts show explicit unavailable/insufficient state instead of fake live history.
      return [];
    });
  }

  /**
   * Public: Retrieves current device connectivity status derived from ThingSpeak created_at.
   */
  function getDeviceStatus() {
    if (_config.mode !== 'LIVE' || !_config.thingspeakChannelId) {
      return Promise.resolve({
        online: false,
        connectivity: 'DEMO',
        freshness: 'DEMO',
        isDemo: true,
        status: NOMINAL_LATEST_FIXTURE.status,
        lastTransmission: null,
        ageSec: null,
        mode: 'DEMO',
        source: 'DEMO'
      });
    }

    return getLatestTelemetry().then(function (latest) {
      return {
        online: latest.online,
        connectivity: latest.connectivity,
        freshness: latest.freshness,
        isDemo: Boolean(latest.isDemo),
        status: latest.status,
        lastTransmission: latest.timestamp,
        ageSec: latest.ageSec,
        mode: 'LIVE',
        source: latest.source,
        error: latest.error || null
      };
    });
  }

  function setMode(mode) {
    _config.mode = (mode === 'LIVE') ? 'LIVE' : 'DEMO';
    clearCache();
    return _config.mode;
  }

  function getMode() {
    return _config.mode;
  }

  /**
   * Sets non-secret runtime configuration (public Channel ID / mode) for testing without storage persistence.
   * NOTE: Write keys and private credentials are NEVER accepted or stored in the frontend.
   */
  function setRuntimeCredentials(creds) {
    if (!creds || typeof creds !== 'object') return;
    if (creds.thingspeakChannelId !== undefined) _config.thingspeakChannelId = String(creds.thingspeakChannelId);
    if (creds.mode !== undefined) _config.mode = creds.mode === 'LIVE' ? 'LIVE' : 'DEMO';
    clearCache();
  }

  return {
    PARAMETERS: PARAMETERS,
    CACHE_TTL_MS: CACHE_TTL_MS,
    ONLINE_MAX_SEC: ONLINE_MAX_SEC,
    STALE_MAX_SEC: STALE_MAX_SEC,
    getLatestTelemetry: getLatestTelemetry,
    getHistoricalFeeds: getHistoricalFeeds,
    getDeviceStatus: getDeviceStatus,
    setMode: setMode,
    getMode: getMode,
    setRuntimeCredentials: setRuntimeCredentials,
    clearCache: clearCache,
    normalizeThingSpeakRecord: normalizeThingSpeakRecord,
    normalizeStatus: normalizeStatus,
    computeConnectivity: computeConnectivity
  };
}));
