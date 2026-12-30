# Campus Environmental Intelligence System (ENVORA)
## 07 — Authoritative Data Contract & Field Mapping

This document locks the cross-layer field names, data types, units, and ranges across Firmware, Cloud, and Frontend.

---

## 1. Master Mapping Table

| Parameter Key | Hardware Sensor | Firmware Var | ESP32 Type | ThingSpeak Field | Web Key | Display Unit | Valid Range | Nominal Range |
|---|---|---|---|---|---|---|---|---|
| **temperature** | BME280 | `tempVal` | `float` | `field1` (`Temperature`) | `temperature` | °C | -10.0 to 60.0 | 20.0 to 32.0 |
| **humidity** | BME280 | `humVal` | `float` | `field2` (`Humidity`) | `humidity` | % | 0.0 to 100.0 | 35.0 to 70.0 |
| **pressure** | BME280 | `pressVal` | `float` | `field3` (`Pressure`) | `pressure` | hPa | 800.0 to 1100.0 | 990.0 to 1030.0 |
| **gas_response** | MQ-135 | `mq135Val` | `int` / `float` | `field4` (`MQ135_Raw_Response`) | `gas_response` | raw (ADC) | 0 to 4095 | 300 to 1200 |
| **noise** | INMP441 | `noiseRmsVal` | `float` | `field5` (`Sound_RMS_Relative`) | `noise` | rel RMS | Relative (uncalibrated) | Pending hardware calibration |
| **status** | ESP32 Firmware | `envStatus` | `const char*` | `status` | `status` | enum | `NORMAL` / `WARNING` | `NORMAL` |

> **Authoritative Status Rule:** The ESP32 computes the overall environmental status (`NORMAL` or `WARNING`) and publishes it via ThingSpeak's `status` parameter. The website treats `status` as authoritative and must not silently contradict it.

---

## 2. Default Alert Thresholds

| Parameter | Normal Max | Warning Max | Critical Range | Notes |
|---|---|---|---|---|
| **Temperature** | $\le 32.0\text{ }^\circ\text{C}$ | $32.1 - 38.0\text{ }^\circ\text{C}$ | $> 38.0\text{ }^\circ\text{C}$ | Campus outdoor/indoor thermal threshold |
| **Humidity** | $30.0 - 70.0\%$ | $70.1 - 85.0\%$ | $> 85.0\%$ or $< 20.0\%$ | Comfort and mold risk boundary |
| **Atmospheric Pressure** | $990 - 1025\text{ hPa}$ | $975 - 989\text{ hPa}$ | $< 975\text{ hPa}$ or $> 1035\text{ hPa}$ | Sudden weather shift indicator |
| **MQ-135 Raw Response** | $\le 900$ raw | $901 - 1500$ raw | $> 1500$ raw | Relative 12-bit ADC response (uncalibrated) |
| **Sound RMS (Relative)** | Provisional (`PENDING CALIBRATION`) | Provisional (`PENDING CALIBRATION`) | Provisional (`PENDING CALIBRATION`) | **Do NOT finalize** warning thresholds until physical INMP441 hardware calibration. |

---

## 3. Connectivity Classification (Derived from `created_at`)

| Age of Latest Valid Feed | Connectivity State | `online` | Freshness Label |
|---|---|---|---|
| **0–120 seconds** | `ONLINE` | `true` | `LIVE` |
| **121–300 seconds** | `STALE` | `false` | `STALE` |
| **> 300 seconds** | `OFFLINE` | `false` | `OFFLINE` |
| **Missing / invalid timestamp** | `UNAVAILABLE` | `false` | `UNAVAILABLE` |

---

## 4. JSON Wire Format

### ThingSpeak Feed Record Schema (`&status=true`)
```json
{
  "created_at": "2026-11-20T10:30:00Z",
  "entry_id": 1420,
  "field1": "26.4",
  "field2": "54.2",
  "field3": "1012.8",
  "field4": "640",
  "field5": "48.5",
  "status": "NORMAL"
}
```

### Internal Frontend Telemetry Record
```json
{
  "timestamp": "2026-11-20T10:30:00Z",
  "temperature": 26.4,
  "humidity": 54.2,
  "pressure": 1012.8,
  "gas_response": 640,
  "noise": 48.5,
  "status": "NORMAL",
  "statusSource": "ESP32_THINGSPEAK",
  "connectivity": "ONLINE",
  "freshness": "LIVE",
  "online": true
}
```
