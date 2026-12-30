/**
 * ENVORA — Public Client-Side Configuration Template (ThingSpeak-Only)
 *
 * Source of Truth: Approved ThingSpeak-Only Architecture Plan & docs/12_ENVIRONMENT_CONFIGURATION.md
 * SECURITY MODEL:
 * - ENVORA is a static frontend without a backend server.
 * - Use a PUBLIC read-only ThingSpeak Channel ID for production website integration (NO API keys in browser).
 * - Keep the ThingSpeak channel PRIVATE during development and bench testing; switch to PUBLIC only when ready.
 * - NEVER put THINGSPEAK_WRITE_API_KEY, private Read API Keys, or Wi-Fi credentials in frontend files or localStorage.
 */

window.ENVORA_CONFIG = {
  // Public read-only ThingSpeak Channel ID (required only when mode === 'LIVE')
  thingspeakChannelId: '',

  // Application Mode: 'DEMO' (default) or 'LIVE'
  mode: 'DEMO',

  // Periodic polling interval matching ThingSpeak free-tier minimum (15 seconds)
  pollIntervalMs: 15000,

  // Connectivity thresholds derived from latest feed created_at timestamp
  onlineMaxSec: 120,   // 0–120s: ONLINE
  staleMaxSec: 300     // 121–300s: STALE; >300s: OFFLINE; missing/invalid: UNAVAILABLE
};
