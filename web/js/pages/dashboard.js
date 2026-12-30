/**
 * ENVORA — Dashboard Page Controller
 * Source of Truth: Approved Phase 1 Implementation Plan & docs/16_VISUAL_REFERENCE_GUIDE.md
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EnvoraDashboard = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var currentRange = '24H';
  var latestTelemetry = null;

  /**
   * Formats a raw timestamp into human-readable time.
   */
  function formatTime(isoString) {
    if (!isoString) return 'No timestamp';
    var d = new Date(isoString);
    return isNaN(d.getTime()) ? 'No timestamp' : d.toTimeString().split(' ')[0] + ' UTC';
  }

  function getShell() {
    return (typeof window !== 'undefined' && window.EnvoraAppShell) ? window.EnvoraAppShell : null;
  }

  /**
   * Initializes the dashboard metrics from the data layer.
   */
  function init() {
    var dataLayer = (typeof window !== 'undefined' && window.EnvoraDataLayer) ? window.EnvoraDataLayer : null;
    if (!dataLayer) return;

    renderLatestData(dataLayer);
    renderFlowChart(dataLayer, currentRange);
    bindRangeButtons(dataLayer);
  }

  function renderLatestData(dataLayer) {
    dataLayer.getLatestTelemetry().then(function (data) {
      if (!data) return;
      latestTelemetry = data;

      var shell = getShell();
      var isSample = shell ? shell.isSampleData(data) : (data.isDemo === true || data.source !== 'THINGSPEAK');
      var connMeta = shell ? shell.getConnectivityMeta(data) : {
        key: data.connectivity || 'UNAVAILABLE',
        pillText: isSample ? 'DEMO / SAMPLE DATA' : ('ESP32 • ' + (data.connectivity || 'UNAVAILABLE')),
        sidebarText: isSample ? 'Sample Data' : (data.connectivity || 'UNAVAILABLE'),
        dotVisible: false,
        color: isSample ? 'var(--color-state-warning)' : 'var(--color-text-muted)',
        isRealOnline: false
      };
      var ageText = shell ? shell.formatAge(data.ageSec) : 'No ThingSpeak timestamp';

      if (shell && typeof shell.updateStatusIndicators === 'function') {
        shell.updateStatusIndicators(data);
      }

      var intel = (typeof window !== 'undefined' && window.EnvoraIntelligence) ? window.EnvoraIntelligence : null;
      var evalRes = intel ? intel.evaluateEnvironmentalState(data) : {
        overallState: data.status || 'UNKNOWN',
        dataAvailability: 'COMPLETE',
        activeCount: 5,
        summaryText: 'Campus environmental telemetry status unavailable.'
      };

      // 1. Ambient State Banner (preserves ESP32-authoritative NORMAL / WARNING status)
      var statusEl = document.getElementById('ambient-state-title');
      var statusDescEl = document.getElementById('ambient-state-desc');
      var badgeEl = document.getElementById('ambient-state-badge');
      if (statusEl) {
        statusEl.textContent = evalRes.overallState;
      }
      if (badgeEl) {
        badgeEl.className = 'hero-state-badge badge-' + evalRes.overallState.toLowerCase();
        if (isSample) {
          badgeEl.textContent = 'SAMPLE DATA · ' + evalRes.overallState;
        } else {
          badgeEl.textContent = evalRes.overallState === 'NORMAL' ? 'Baseline Stable' :
            (evalRes.overallState === 'WARNING' ? 'ESP32 Warning' : 'Critical Breach');
        }
      }
      if (statusDescEl) {
        statusDescEl.textContent = isSample ?
          ('DEMO / SAMPLE DATA: ' + evalRes.summaryText) :
          evalRes.summaryText;
      }

      var lastUpdatedEl = document.getElementById('hero-last-updated');
      if (lastUpdatedEl) {
        if (data.source === 'DEMO_FALLBACK') {
          lastUpdatedEl.textContent = 'DEMO / SAMPLE DATA · ThingSpeak UNAVAILABLE';
        } else if (isSample) {
          lastUpdatedEl.textContent = 'DEMO / SAMPLE DATA · No live ThingSpeak sync';
        } else {
          lastUpdatedEl.textContent = 'ThingSpeak · ' + (data.timestamp ? (formatTime(data.timestamp) + ' (' + ageText + ')') : 'UNAVAILABLE');
        }
      }

      var lastUpdatedPanelEl = document.getElementById('hero-last-updated-panel');
      if (lastUpdatedPanelEl) {
        lastUpdatedPanelEl.textContent = isSample ?
          'Sample Data (no ThingSpeak timestamp)' :
          (data.timestamp ? (formatTime(data.timestamp) + ' · ' + ageText) : 'UNAVAILABLE');
      }

      var freshnessEl = document.getElementById('hero-freshness');
      if (freshnessEl) {
        freshnessEl.textContent = connMeta.isRealOnline ? 'LIVE ThingSpeak Feed' : connMeta.pillText;
        freshnessEl.style.color = connMeta.color;
      }

      var heroNodeStatusEl = document.getElementById('hero-node-status');
      if (heroNodeStatusEl) {
        heroNodeStatusEl.textContent = 'ESP32 DevKit V1 • ' + connMeta.key;
      }

      var dataAvailEl = document.getElementById('hero-data-avail');
      if (dataAvailEl) {
        if (isSample) {
          dataAvailEl.textContent = 'SAMPLE (' + evalRes.activeCount + '/5 channels)';
          dataAvailEl.style.color = 'var(--color-state-warning)';
          dataAvailEl.title = 'Displaying deterministic DEMO sample values. No live hardware feed active.';
        } else {
          dataAvailEl.textContent = evalRes.dataAvailability === 'DEGRADED' ?
            'DEGRADED (' + evalRes.activeCount + '/5 Available)' : 'COMPLETE (5/5 Available)';
          dataAvailEl.style.color = evalRes.dataAvailability === 'DEGRADED' ? 'var(--color-state-warning)' : 'var(--color-state-normal)';
          dataAvailEl.title = evalRes.dataAvailability === 'DEGRADED' ?
            'Data availability degraded: ' + evalRes.activeCount + ' of 5 ThingSpeak fields available.' :
            'All 5 ThingSpeak fields received.';
        }
      }

      // 2. Exact Five Environmental Parameters (null-safe; never fabricate 0)
      updateCard('temp-val', data.temperature !== undefined && data.temperature !== null ? data.temperature.toFixed(1) : 'UNAVAILABLE');
      updateCard('humidity-val', data.humidity !== undefined && data.humidity !== null ? data.humidity.toFixed(1) : 'UNAVAILABLE');
      updateCard('pressure-val', data.pressure !== undefined && data.pressure !== null ? data.pressure.toFixed(1) : 'UNAVAILABLE');
      updateCard('gas-val', data.gas_response !== undefined && data.gas_response !== null ? Math.round(data.gas_response) : 'UNAVAILABLE');
      updateCard('noise-val', data.noise !== undefined && data.noise !== null ? data.noise.toFixed(1) : 'UNAVAILABLE');

      // 3. System Signals & Device Status (never claim real connectivity in DEMO/fallback)
      updateCard('signals-source-badge', isSample ? 'DEMO' : connMeta.key);
      updateCard('signal-ingestion', data.source === 'DEMO_FALLBACK' ? 'ThingSpeak UNAVAILABLE' :
        (isSample ? 'DEMO (No live feed)' : (data.timestamp ? ageText + ' (' + connMeta.key + ')' : 'UNAVAILABLE')));
      updateCard('signal-active-sensors', isSample ? (evalRes.activeCount + ' / 5 Sample') : (evalRes.activeCount + ' / 5 ' + connMeta.key));
      var activeWrap = document.getElementById('signal-active-wrap');
      if (activeWrap) activeWrap.style.color = connMeta.color;
      var activeDot = document.getElementById('signal-active-dot');
      if (activeDot) activeDot.style.display = connMeta.dotVisible ? '' : 'none';
      updateCard('signal-datapoints', isSample ? '15 sample records (DEMO)' : 'ThingSpeak Channel Buffer');

      var deviceBadge = document.getElementById('device-badge');
      if (deviceBadge) {
        deviceBadge.textContent = connMeta.isRealOnline ? 'Connected' : connMeta.sidebarText;
        deviceBadge.style.color = connMeta.color;
      }
      updateCard('device-banner-name', 'ESP32 DevKit V1 • ' + connMeta.key);
      updateCard('device-active-count', isSample ? (evalRes.activeCount + '/5 Sample Channels') : (evalRes.activeCount + '/5 Fields Available'));
      updateCard('device-last-tx', isSample ?
        (data.source === 'DEMO_FALLBACK' ? 'ThingSpeak error: ' + (data.error || 'Unavailable') : 'Last ThingSpeak upload: None (DEMO)') :
        ('Last transmission: ' + (data.timestamp ? (formatTime(data.timestamp) + ' (' + ageText + ')') : 'UNAVAILABLE')));

      // 4. Daily Environmental Summary (strictly null-safe)
      updateCard('summary-avg-temp', (data.temperature !== undefined && data.temperature !== null ? data.temperature.toFixed(1) + ' °C' : 'UNAVAILABLE'));
      updateCard('summary-avg-humidity', (data.humidity !== undefined && data.humidity !== null ? data.humidity.toFixed(1) + ' %' : 'UNAVAILABLE'));
      updateCard('summary-avg-pressure', (data.pressure !== undefined && data.pressure !== null ? data.pressure.toFixed(1) + ' hPa' : 'UNAVAILABLE'));
      updateCard('summary-avg-sound', (data.noise !== undefined && data.noise !== null ? data.noise.toFixed(1) + ' rel RMS' : 'UNAVAILABLE'));
      updateCard('summary-avg-gas', (data.gas_response !== undefined && data.gas_response !== null ? Math.round(data.gas_response) + ' raw' : 'UNAVAILABLE'));
      updateCard('summary-avg-state', evalRes.overallState);

      var stateNoteEl = document.getElementById('summary-avg-state-note');
      if (stateNoteEl) {
        stateNoteEl.textContent = isSample ? 'SAMPLE DATA' :
          (evalRes.overallState === 'NORMAL' ? 'ESP32 Reported NORMAL' :
            (evalRes.overallState === 'WARNING' ? 'ESP32 Reported WARNING' : 'Unavailable'));
      }

      var logsLabel = document.getElementById('field-logs-source-label');
      if (logsLabel) {
        logsLabel.textContent = isSample ? 'Sample Data' : ('ThingSpeak · ' + connMeta.key);
      }
    }).catch(function (err) {
      showErrorState(err);
    });
  }

  function updateCard(elemId, value) {
    var el = document.getElementById(elemId);
    if (el) el.textContent = value;
  }

  function renderFlowChart(dataLayer, range) {
    var svg = document.getElementById('flow-chart-svg');
    if (!svg) return;

    dataLayer.getHistoricalFeeds('gas_response', range).then(function (series) {
      if (!series || series.length < 2) {
        showInsufficientData();
        return;
      }

      var intel = (typeof window !== 'undefined' && window.EnvoraIntelligence) ? window.EnvoraIntelligence : null;
      var bounds = intel ? intel.computeDatasetBounds(series, 'gas_response', 0.15) : { min: 400, max: 550 };
      var minVal = bounds.min;
      var maxVal = bounds.max;
      var width = 1000;
      var height = 300;
      var stepX = width / (series.length - 1);

      var points = series.map(function (item, idx) {
        var x = idx * stepX;
        var normalizedY = (item.value - minVal) / (maxVal - minVal || 1);
        var y = 240 - (normalizedY * 175);
        return { x: x, y: y, val: Math.round(item.value), time: formatTime(item.timestamp), status: item.status || null };
      });

      // Primary organic bezier path
      var dPath = 'M ' + points[0].x + ' ' + points[0].y;
      for (var i = 1; i < points.length; i++) {
        var prev = points[i - 1];
        var curr = points[i];
        var midX = (prev.x + curr.x) / 2;
        dPath += ' C ' + midX + ' ' + prev.y + ', ' + midX + ' ' + curr.y + ', ' + curr.x + ' ' + curr.y;
      }
      var areaPath = dPath + ' L ' + width + ' ' + height + ' L 0 ' + height + ' Z';

      // Secondary subtle reference curve (representing diurnal baseline drift)
      var secPoints = points.map(function (p, idx) {
        var drift = Math.sin((idx / (points.length - 1)) * Math.PI) * 20;
        var secY = Math.min(270, Math.max(50, p.y + 28 - drift));
        return { x: p.x, y: secY };
      });
      var secDPath = 'M ' + secPoints[0].x + ' ' + secPoints[0].y;
      for (var j = 1; j < secPoints.length; j++) {
        var p0 = secPoints[j - 1];
        var p1 = secPoints[j];
        var mX = (p0.x + p1.x) / 2;
        secDPath += ' C ' + mX + ' ' + p0.y + ', ' + mX + ' ' + p1.y + ', ' + p1.x + ' ' + p1.y;
      }
      var secAreaPath = secDPath + ' L ' + width + ' ' + height + ' L 0 ' + height + ' Z';

      var areaEl = document.getElementById('flow-area-path');
      var lineEl = document.getElementById('flow-line-path');
      var secAreaEl = document.getElementById('flow-secondary-area');
      var secLineEl = document.getElementById('flow-secondary-line');

      if (areaEl) areaEl.setAttribute('d', areaPath);
      if (lineEl) lineEl.setAttribute('d', dPath);
      if (secAreaEl) secAreaEl.setAttribute('d', secAreaPath);
      if (secLineEl) secLineEl.setAttribute('d', secDPath);

      setupChartTooltips(points);
    }).catch(function (err) {
      showErrorState(err);
    });
  }

  function setupChartTooltips(points) {
    var container = document.getElementById('flow-chart-container');
    var tooltip = document.getElementById('chart-hover-tooltip');
    var crosshair = document.getElementById('flow-crosshair');
    var outerCircle = document.getElementById('flow-crosshair-outer');
    var innerCircle = document.getElementById('flow-crosshair-inner');

    if (!container || !tooltip) return;

    var rafId = null;
    var liveIdx = Math.min(points.length - 1, Math.floor(points.length * 0.74));
    var livePoint = points[liveIdx];

    function applyPoint(p, isHover) {
      if (crosshair) {
        crosshair.setAttribute('x1', p.x);
        crosshair.setAttribute('x2', p.x);
        crosshair.style.display = 'block';
      }
      if (outerCircle) {
        outerCircle.setAttribute('cx', p.x);
        outerCircle.setAttribute('cy', p.y);
        outerCircle.style.display = 'block';
      }
      if (innerCircle) {
        innerCircle.setAttribute('cx', p.x);
        innerCircle.setAttribute('cy', p.y);
        innerCircle.style.display = 'block';
      }

      tooltip.style.display = 'flex';
      var rect = container.getBoundingClientRect();
      var containerWidth = rect.width || 1000;
      var leftPos = Math.min(containerWidth - 260, Math.max(16, (p.x / 1000) * containerWidth - 110));
      tooltip.style.left = leftPos + 'px';
      tooltip.style.top = isHover ? '1.75rem' : '2rem';
      tooltip.innerHTML = '<div class="flow-tooltip-header">' +
        '<span class="flow-tooltip-time">' + p.time + '</span>' +
        '<span class="flow-tooltip-station">' + ((latestTelemetry && latestTelemetry.source === 'THINGSPEAK') ? 'ThingSpeak Feed' : 'DEMO / SAMPLE DATA') + '</span>' +
        '</div>' +
        '<div class="flow-tooltip-body">' +
        '<span class="flow-tooltip-reading">MQ-135 Gas: ' + p.val + ' raw</span>' +
        '<span class="text-muted">•</span>' +
        '<span class="flow-tooltip-status">' + (p.status || 'NORMAL') + '</span>' +
        '</div>';
    }

    // Set initial Live marker
    if (livePoint) {
      applyPoint(livePoint, false);
    }

    container.addEventListener('mousemove', function (e) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        var rect = container.getBoundingClientRect();
        var relX = (e.clientX - rect.left) / rect.width;
        var pointIdx = Math.round(relX * (points.length - 1));
        if (pointIdx >= 0 && pointIdx < points.length) {
          applyPoint(points[pointIdx], true);
        }
      });
    });

    container.addEventListener('mouseleave', function () {
      if (rafId) cancelAnimationFrame(rafId);
      if (livePoint) {
        applyPoint(livePoint, false);
      }
    });
  }

  function bindRangeButtons(dataLayer) {
    var buttons = document.querySelectorAll('[data-range-btn]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentRange = btn.getAttribute('data-range-btn');
        renderFlowChart(dataLayer, currentRange);
      });
    });
  }

  function showErrorState(err) {
    var banner = document.getElementById('state-alert-banner');
    if (banner) {
      banner.style.display = 'flex';
      banner.textContent = 'Telemetry communication alert: ' + (err.message || 'Unable to load live telemetry fixtures.');
    }
  }

  function showInsufficientData() {
    var container = document.getElementById('flow-chart-container');
    if (container) {
      container.innerHTML = '<div class="state-insufficient-data">INSUFFICIENT HISTORICAL OBSERVATIONS (< 5 DATA POINTS)</div>';
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  return {
    init: init,
    renderLatestData: renderLatestData,
    renderFlowChart: renderFlowChart
  };
}));
