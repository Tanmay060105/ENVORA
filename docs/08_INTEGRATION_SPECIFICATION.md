# Campus Environmental Intelligence System (ENVORA)
## 08 — Integration Specification (ThingSpeak)

This document specifies the exact REST API endpoints, rate limits, status handling, connectivity detection, and error handling for ENVORA's ThingSpeak-only architecture.

---

## 1. ThingSpeak REST API Integration

### 1.1 Read Latest Feed (Live Polling & Status)
- **Base URL:** `https://api.thingspeak.com/channels/{CHANNEL_ID}/feeds.json`
- **HTTP Method:** `GET`
- **Query Parameters:**
  - `results=1`: Return latest single feed entry.
  - `status=true`: **Required** so ThingSpeak returns the ESP32-reported `status` (`NORMAL` / `WARNING`).
- **Example Call (Production Public Read-Only Channel — zero keys in browser):**
  `https://api.thingspeak.com/channels/1234567/feeds.json?results=1&status=true`

### 1.2 Read Channel Feeds (Historical Data)
- **Query Parameters:**
  - `results`: Number of entries to retrieve (e.g. `results=96` for 24h, `672` for 7d, `2880` for 30d; max `8000`).
  - `status=true`: Include channel `status` history.
- **Example Call:**
  `https://api.thingspeak.com/channels/1234567/feeds.json?results=96&status=true`

### 1.3 Rate Limits & Security Model
- ThingSpeak free tier: **15-second minimum update interval** per channel.
- Keep channel **private during development/testing**; switch to **public read-only** only when ready for static website integration.
- **Never** expose `THINGSPEAK_WRITE_API_KEY` or private read keys in frontend code or browser storage.
- Frontend caches responses in memory for **15 seconds** and pauses polling while `document.hidden` is true.

---

## 2. Timestamp-Based Device Connectivity

Derived strictly from `Date.now() - Date.parse(feed.created_at)` (negative clock skew clamped to `0`):
- **0–120 seconds:** `ONLINE` (`freshness: 'LIVE'`, `online: true`)
- **121–300 seconds:** `STALE` (`freshness: 'STALE'`, `online: false`)
- **> 300 seconds:** `OFFLINE` (`freshness: 'OFFLINE'`, `online: false`)
- **Missing / invalid timestamp:** `UNAVAILABLE` (`freshness: 'UNAVAILABLE'`, `online: false`)

---

## 3. Client-Side Data Layer Architecture (`web/js/data-layer.js`)

```text
       UI Request (getLatestTelemetry / getHistoricalFeeds)
                       │
                       ▼
          Data Layer Cache Valid (<15s)?
               ├── Yes ──► Return In-Memory Cache
               └── No
                       │
                       ▼
        Is LIVE Mode & Channel ID Configured?
               ├── Yes ──► GET ThingSpeak REST API (&status=true)
               │                │
               │         Success?
               │           ├── Yes ──► Normalize field1..5, status & created_at
               │           │           Compute ONLINE/STALE/OFFLINE/UNAVAILABLE
               │           │           Cache (15s) & Return
               │           └── No  ──► Fallback to Cached (STALE) or DEMO + Error
               │
               └── No  ──► Return Deterministic DEMO Telemetry Fixture
```

---

## 4. Normalization Rules
1. Strip non-numeric artifacts: `parseFloat(feed.field1)` with `isNaN` check.
2. If a specific field is `null` or non-numeric, return `null` (`UNAVAILABLE`) rather than replacing with `0`.
3. Parse `feed.status` strictly to `'NORMAL'`, `'WARNING'`, or `null` (ESP32 is authoritative for overall status).
4. Validate `feed.created_at` via `Date.parse()`; if missing or invalid, never substitute `new Date()` — mark `connectivity: 'UNAVAILABLE'`.
