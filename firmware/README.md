# ESP32 Firmware Configuration & ThingSpeak Integration

This directory holds the ESP32 DevKit V1 configuration template (`config.example.h`) and future modular Arduino C++ firmware (`firmware.ino`).

## Locked Architecture (ThingSpeak-Only)
`Sensors (BME280, MQ-135, INMP441) → ESP32 DevKit V1 → Wi-Fi → ThingSpeak → ENVORA Website`

Blynk has been removed completely. Do **not** include `<BlynkSimpleEsp32.h>` or Blynk credentials.

## Setup
1. Copy `firmware/config.example.h` to `firmware/config.h` (gitignored).
2. Enter real Wi-Fi credentials, `THINGSPEAK_CHANNEL_ID`, and `THINGSPEAK_WRITE_API_KEY`.
3. Keep the ThingSpeak channel **private** during development and bench testing.
4. Switch the channel to **public read-only** only when ready for production website integration (no API keys belong in the browser).

## Locked ThingSpeak Upload Contract (`>= 15s` non-blocking interval)
- `ThingSpeak.setField(1, tempVal)` — Temperature (°C, BME280)
- `ThingSpeak.setField(2, humVal)` — Humidity (%, BME280)
- `ThingSpeak.setField(3, pressVal)` — Pressure (hPa, BME280)
- `ThingSpeak.setField(4, mq135Val)` — `MQ135_Raw_Response` (0–4095 raw ADC, MQ-135)
- `ThingSpeak.setField(5, noiseRmsVal)` — `Sound_RMS_Relative` (uncalibrated relative RMS, INMP441)
- `ThingSpeak.setStatus(envStatus)` — Authoritative overall status: `"NORMAL"` or `"WARNING"` (call **before** `ThingSpeak.writeFields(...)`).

## Locked GPIO Mapping
- **BME280 / LCD (I2C):** SDA → `GPIO21`, SCL → `GPIO22` (verify BME280 `0x76` vs `0x77` on hardware)
- **MQ-135 (Analog):** AOUT → `GPIO34` (`ADC1_CH6`)
- **INMP441 (I2S):** SCK → `GPIO14`, WS → `GPIO15`, SD → `GPIO32` (`L/R` → GND)
- **Indicators:** Green LED → `GPIO25`, Red LED → `GPIO26`, Buzzer → `GPIO27`

## Calibration Note
Do **not** finalize the `Sound_RMS_Relative` warning threshold (`SOUND_RMS_WARN_MIN_REL`) until actual INMP441 hardware calibration is performed on the assembled station.
