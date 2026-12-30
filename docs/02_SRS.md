# Campus Environmental Intelligence System (ENVORA)
## 02 — Software Requirements Specification (SRS)

**Version:** 1.0  
**Status:** Locked Specification  
**System Boundary:** BME280, MQ-135, INMP441 → ESP32 → Wi-Fi → ThingSpeak → Custom Web App

---

## 1. Actors & Roles
- **Viewer:** Accesses 6 screens (Dashboard, Live Monitoring, Historical Analysis, Prediction, Alerts, Reports). Read-only.
- **System Operator:** Manages physical hardware, Wi-Fi credentials, and cloud channel keys.
- **Automated System:** Acquires sensor data, publishes to cloud, calculates linear regression, and monitors alert thresholds.

---

## 2. Core Functional Requirements
- **FR-SENSOR-001..005:** Measure Temperature, Humidity, Pressure, Gas Response, Noise.
- **FR-DASH-001..006:** Render ESP32-reported overall state (`NORMAL`, `WARNING`) from ThingSpeak `status`, 5 parameter cards, environmental flow trend, and connectivity state (`ONLINE`, `STALE`, `OFFLINE`, `UNAVAILABLE`).
- **FR-LIVE-001..005:** Periodic ThingSpeak polling (≥15s), telemetry entry from right edge (500–700 ms), timestamp-based connectivity status (`0–120s` `ONLINE`, `121–300s` `STALE`, `>300s` `OFFLINE`, missing/invalid `UNAVAILABLE`), and last updated timestamp.
- **FR-HIST-001..007:** Parameter switcher, time ranges (24H, 7D, 30D, Custom), Avg/Min/Max/Current stats. No PM parameters.
- **FR-PRED-001..010:** Client-side linear regression on MQ-135, forecast $t_{n+1}$, slope classification (RISING/FALLING/STABLE), insufficient-data fallback when $<5$ points.
- **FR-ALERT-001..008:** Configurable thresholds, warning/critical severity, active/resolved logs, anti-oscillation debounce.
- **FR-REPORT-001..005:** Presentation-ready academic report with print/export support.

---

## 3. Business Rules
- **BR-001 / BR-002:** ESP32 DevKit V1 is the authoritative source of overall campus environmental status (`NORMAL` / `WARNING`), transmitted via ThingSpeak `status`. Client-side parameter checks provide supporting breakdown and must not silently contradict firmware-reported overall status.
- **BR-003 / BR-004:** Never fabricate missing data or replace missing sensor values with 0. Explicitly show `UNAVAILABLE`.
- **BR-005:** MQ-135 is strictly described as relative sensor response.
