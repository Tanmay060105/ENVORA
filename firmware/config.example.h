/**
 * ENVORA — ESP32 Firmware Configuration Template
 *
 * Copy this file to `firmware/config.h` (which is gitignored) and fill in local values.
 * SECURITY RULES:
 * - NEVER commit `firmware/config.h`, real Wi-Fi credentials, or THINGSPEAK_WRITE_API_KEY.
 * - Keep the ThingSpeak channel PRIVATE during development and bench testing.
 * - Switch the ThingSpeak channel to PUBLIC read-only only when ready for static web integration.
 * - THINGSPEAK_WRITE_API_KEY belongs EXCLUSIVELY on the ESP32 — never in frontend code.
 */

#ifndef ENVORA_CONFIG_H
#define ENVORA_CONFIG_H

// ---------------------------------------------------------------------------
// 1. Wi-Fi Credentials (2.4 GHz)
// ---------------------------------------------------------------------------
#define WIFI_SSID               "YOUR_WIFI_SSID"
#define WIFI_PASSWORD           "YOUR_WIFI_PASSWORD"

// ---------------------------------------------------------------------------
// 2. ThingSpeak Channel Configuration (Single Cloud Platform)
// ---------------------------------------------------------------------------
#define THINGSPEAK_CHANNEL_ID       0000000UL
#define THINGSPEAK_WRITE_API_KEY    "YOUR_THINGSPEAK_WRITE_API_KEY"
#define THINGSPEAK_UPLOAD_INTERVAL_MS 15000UL  // Free tier minimum: >= 15 seconds

// ThingSpeak Field Mapping (LOCKED)
//   Field 1: Temperature        (°C, BME280)
//   Field 2: Humidity           (%, BME280)
//   Field 3: Pressure           (hPa, BME280)
//   Field 4: MQ135_Raw_Response (0–4095 raw ADC, MQ-135)
//   Field 5: Sound_RMS_Relative (relative RMS, INMP441 — uncalibrated)
//   Status : "NORMAL" / "WARNING" (computed authoritatively on ESP32)

// ---------------------------------------------------------------------------
// 3. Locked ESP32 DevKit V1 GPIO Mapping
// ---------------------------------------------------------------------------
// BME280 & I2C LCD (shared I2C bus; verify BME280 address 0x76 or 0x77 on hardware)
#define PIN_I2C_SDA             21
#define PIN_I2C_SCL             22

// MQ-135 Gas Sensor (Analog ADC1_CH6; 5V heater, 3.3V-safe ADC input)
#define PIN_MQ135_ADC           34

// INMP441 I2S Digital MEMS Microphone (L/R tied to GND -> Left channel)
#define PIN_INMP441_SCK         14
#define PIN_INMP441_WS          15
#define PIN_INMP441_SD          32

// Local Indicators
#define PIN_LED_GREEN           25  // NORMAL status indicator (via 220 ohm resistor)
#define PIN_LED_RED             26  // WARNING status indicator (via 220 ohm resistor)
#define PIN_BUZZER              27  // Active buzzer

// ---------------------------------------------------------------------------
// 4. Authoritative Environmental Status Thresholds (NORMAL / WARNING)
// ---------------------------------------------------------------------------
#define TEMP_NORMAL_MAX_C       32.0f
#define HUMIDITY_NORMAL_MIN_PCT 30.0f
#define HUMIDITY_NORMAL_MAX_PCT 70.0f
#define PRESSURE_NORMAL_MIN_HPA 990.0f
#define PRESSURE_NORMAL_MAX_HPA 1025.0f
#define MQ135_NORMAL_MAX_RAW    900

// DO NOT FINALIZE Sound RMS warning threshold until physical INMP441 calibration.
// Placeholder value below is disabled/provisional until bench characterization.
#define SOUND_RMS_CALIBRATED    0       // Set to 1 only after hardware calibration
#define SOUND_RMS_WARN_MIN_REL  0.0f    // PROVISIONAL — PENDING HARDWARE CALIBRATION

#endif // ENVORA_CONFIG_H
