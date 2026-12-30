/**
 * ENVORA — Application Shell Foundation
 * Source of Truth: Stitch References & docs/16_VISUAL_REFERENCE_GUIDE.md
 * 
 * Responsibilities:
 * - Provides consistent shared navigation across the 6 application pages.
 * - Handles active page route highlighting derived directly from Stitch.
 * - Adheres strictly to the minimum implementation necessary without unsupported additions.
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EnvoraAppShell = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // The 6 canonical application destinations
  var NAV_ITEMS = [
    { id: 'dashboard', label: '01 Dashboard', url: 'dashboard.html' },
    { id: 'live-monitoring', label: '02 Live Monitoring', url: 'live-monitoring.html' },
    { id: 'historical-analysis', label: '03 Historical Analysis', url: 'historical-analysis.html' },
    { id: 'prediction', label: '04 Prediction', url: 'prediction.html' },
    { id: 'alerts', label: '05 Alerts', url: 'alerts.html' },
    { id: 'reports', label: '06 Reports', url: 'reports.html' }
  ];

  /**
   * Identifies the current active navigation item based on current location.
   * @returns {string} The active navigation route URL.
   */
  function getActiveRoute() {
    var path = (typeof window !== 'undefined' && window.location) ? window.location.pathname : '';
    for (var i = 0; i < NAV_ITEMS.length; i++) {
      if (path.indexOf(NAV_ITEMS[i].url) !== -1) {
        return NAV_ITEMS[i].url;
      }
    }
    return 'dashboard.html'; // default fallback
  }

  /**
   * Renders the shared navigation markup into a target container element.
   * @param {HTMLElement|string} target - Container element or selector string.
   */
  function renderNav(target) {
    var container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!container) return;

    var activeUrl = getActiveRoute();

    var navHtml = '<nav class="envora-nav" aria-label="Main Navigation">' +
      '<div class="envora-nav-brand">' +
        '<a href="dashboard.html" class="brand-link">ENVORA</a>' +
      '</div>' +
      '<ul class="envora-nav-list" role="menubar">';

    for (var i = 0; i < NAV_ITEMS.length; i++) {
      var item = NAV_ITEMS[i];
      var isActive = (item.url === activeUrl);
      var ariaAttr = isActive ? ' aria-current="page"' : '';
      var activeClass = isActive ? ' nav-item-active' : '';

      navHtml += '<li class="nav-item' + activeClass + '" role="none">' +
        '<a href="' + item.url + '" class="nav-link" role="menuitem"' + ariaAttr + '>' +
          item.label +
        '</a>' +
      '</li>';
    }

    navHtml += '</ul></nav>';
    container.innerHTML = navHtml;
  }

  /**
   * Returns true whenever telemetry originates from DEMO fixtures or fallback sample data.
   */
  function isSampleData(data) {
    if (!data) return true;
    return data.isDemo === true || data.source === 'DEMO' || data.source === 'DEMO_FALLBACK';
  }

  /**
   * Formats elapsed age in seconds without ever fabricating an age when timestamp is missing.
   */
  function formatAge(ageSec) {
    if (ageSec === null || ageSec === undefined || typeof ageSec !== 'number' || isNaN(ageSec)) {
      return 'No ThingSpeak timestamp';
    }
    if (ageSec < 60) return ageSec + 's ago';
    var mins = Math.floor(ageSec / 60);
    var secs = ageSec % 60;
    return secs > 0 ? (mins + 'm ' + secs + 's ago') : (mins + 'm ago');
  }

  /**
   * Resolves honest connectivity badge labels strictly from ThingSpeak timestamp state.
   */
  function getConnectivityMeta(data) {
    var isDemo = isSampleData(data);
    var source = data && data.source ? data.source : 'DEMO';
    var conn = data && data.connectivity ? data.connectivity : 'UNAVAILABLE';
    var isRealOnline = !isDemo && source === 'THINGSPEAK' && conn === 'ONLINE' && data.online === true;

    if (isRealOnline) {
      return {
        key: 'ONLINE',
        pillText: 'ESP32 • ONLINE',
        sidebarText: 'Online',
        dotVisible: true,
        color: 'var(--color-state-normal)',
        isRealOnline: true,
        isSample: false
      };
    }

    if (source === 'DEMO_FALLBACK') {
      return {
        key: 'UNAVAILABLE',
        pillText: 'DEMO • ThingSpeak UNAVAILABLE',
        sidebarText: 'Unavailable',
        dotVisible: false,
        color: 'var(--color-state-warning)',
        isRealOnline: false,
        isSample: true
      };
    }

    if (isDemo) {
      return {
        key: 'DEMO',
        pillText: 'DEMO / SAMPLE DATA',
        sidebarText: 'Sample Data',
        dotVisible: false,
        color: 'var(--color-state-warning)',
        isRealOnline: false,
        isSample: true
      };
    }

    if (conn === 'STALE') {
      return {
        key: 'STALE',
        pillText: 'ESP32 • STALE',
        sidebarText: 'Stale',
        dotVisible: false,
        color: 'var(--color-state-warning)',
        isRealOnline: false,
        isSample: false
      };
    }

    if (conn === 'OFFLINE') {
      return {
        key: 'OFFLINE',
        pillText: 'ESP32 • OFFLINE',
        sidebarText: 'Offline',
        dotVisible: false,
        color: '#B84A39',
        isRealOnline: false,
        isSample: false
      };
    }

    return {
      key: 'UNAVAILABLE',
      pillText: 'ESP32 • UNAVAILABLE',
      sidebarText: 'Unavailable',
      dotVisible: false,
      color: 'var(--color-text-muted)',
      isRealOnline: false,
      isSample: false
    };
  }

  /**
   * Synchronizes shared header hardware pill and sidebar station status badge across all 6 pages.
   */
  function updateStatusIndicators(data) {
    if (typeof document === 'undefined') return;
    var meta = getConnectivityMeta(data);

    var hwPills = document.querySelectorAll('.hardware-pill');
    hwPills.forEach(function (pill) {
      var dot = pill.querySelector('.pulse-dot, .relative-pulse-wrapper');
      var span = pill.querySelector('#stream-status-pill') || pill.querySelector('span:last-child');
      if (span) {
        span.textContent = meta.pillText;
      }
      if (dot) {
        dot.style.display = meta.dotVisible ? '' : 'none';
      }
      pill.style.color = meta.color;
    });

    var nodeStatuses = document.querySelectorAll('.node-status-online');
    nodeStatuses.forEach(function (el) {
      el.style.color = meta.color;
      var dot = el.querySelector('.pulse-dot');
      if (dot) {
        dot.style.display = meta.dotVisible ? '' : 'none';
      }
      // Update text node following dot without destroying markup
      var updated = false;
      for (var i = el.childNodes.length - 1; i >= 0; i--) {
        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].textContent.trim().length > 0) {
          el.childNodes[i].textContent = ' ' + meta.sidebarText;
          updated = true;
          break;
        }
      }
      if (!updated) {
        el.appendChild(document.createTextNode(' ' + meta.sidebarText));
      }
    });
  }

  /**
   * Initializes the application shell on DOMContentLoaded.
   */
  function init() {
    var navContainer = document.querySelector('[data-envora-shell-nav]');
    if (navContainer) {
      renderNav(navContainer);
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
    NAV_ITEMS: NAV_ITEMS,
    getActiveRoute: getActiveRoute,
    renderNav: renderNav,
    isSampleData: isSampleData,
    formatAge: formatAge,
    getConnectivityMeta: getConnectivityMeta,
    updateStatusIndicators: updateStatusIndicators,
    init: init
  };
}));
