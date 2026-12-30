# Campus Environmental Intelligence System (ENVORA)
## 12 — Environment & Configuration Specification

This document specifies credential security, environment configurations, and configuration storage rules.

---

## 1. Secrets & Credential Policy
- **ZERO Hardcoded Secrets:** Wi-Fi SSID, Wi-Fi password, and `THINGSPEAK_WRITE_API_KEY` must NEVER be committed to Git or placed in any frontend code or browser storage.
- **Production Read Access:** Because ENVORA is a static frontend with no backend server, production website integration uses a **public read-only ThingSpeak channel** (no API keys in the browser).
- **Development vs. Production:** Keep the ThingSpeak channel **private** during development and testing; switch it to **public read-only** only when ready for website integration.
- **Configuration Templates:** Store placeholders in `.env.example`, `firmware/config.example.h`, and `web/js/config.example.js`.

---

## 2. Configuration Storage Layers

### 2.1 Hardware / Firmware Layer (`firmware/config.h` — gitignored)
Copy `firmware/config.example.h` to `firmware/config.h` and enter local credentials:
```cpp
// Example firmware config template (see firmware/config.example.h)
#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

#define THINGSPEAK_CHANNEL_ID 0000000UL
#define THINGSPEAK_WRITE_API_KEY "YOUR_THINGSPEAK_WRITE_API_KEY"
```

### 2.2 Web Application Layer (`web/js/config.example.js`)
The static frontend requires **no secret keys** and stores **no credentials in `localStorage`**:
- `thingspeakChannelId`: Public read-only ThingSpeak Channel ID (e.g. `'1234567'`)
- `mode`: `'DEMO'` (default) or `'LIVE'`
- `pollIntervalMs`: Polling rate in milliseconds (default: `15000`, matching ThingSpeak free tier)
- `onlineMaxSec`: Max age for `ONLINE` state (`120`)
- `staleMaxSec`: Max age for `STALE` state (`300`; `>300` = `OFFLINE`, invalid = `UNAVAILABLE`)
