# ENVORA — Master Animation Choreography Plan (20.32-Second Continuous Seamless Loop)

**Document Version:** 2.1.0  
**Project:** ENVORA (Campus Environmental Intelligence System)  
**System Identity:** ENVORA Light Design System  
**Design Quality Benchmark:** AETHER-Level Interface Sophistication & Spatial Rigor  
**Master Timeline Duration:** Exactly 20.32 Seconds (20,320 Milliseconds Elapsed Time)  
**Execution Paradigm:** Autonomous, Continuously Looping DOM/CSS/JS Engine  
**Timing Model:** High-Resolution Normalized Elapsed Time ($\tau \in [0.0, 1.0)$) via Modulo Looping  
**Loop Closure Invariant:** $\mathbf{S}(20.32\text{s}) \equiv \mathbf{S}(0.00\text{s})$ and $\left.\frac{d\mathbf{S}}{dt}\right|_{20.32\text{s}} = \left.\frac{d\mathbf{S}}{dt}\right|_{0.00\text{s}} = \mathbf{0}$  
**Reference Video Specification:** `WhatsApp_Video_2026-11-25_at_4.58.46_PM.mp4`

---

## 1. Executive Summary & Design System Invariants

This specification governs the autonomous presentation choreography for the ENVORA landing page. The sequence directly reproduces the ten-scene cinematic narrative of the reference recording while upholding **AETHER-level visual sophistication**:
- **Light Environmental Identity:** Predominantly light architectural palette: Soft Ivory (`#FBF9F2`), Cream (`#F7F3E8`), Warm Beige (`#E9E0CC`), Deep Olive (`#3F4D27`), Olive (`#667A3E`), and Dark Ink (`#292D22`).
- **Autonomous Playback Engine:** The presentation executes autonomously upon load without requiring user scroll interaction, maintaining an unbroken continuous loop. It is rendered through hardware-accelerated CSS 3D transforms (`translate3d`, `rotateX/Y/Z`) and high-resolution elapsed-time JavaScript binding (`performance.now()`), not as a pre-rendered video file.
- **Elapsed-Time Timing Architecture:** Timekeeping is driven by wall-clock elapsed time with modulo cycling ($t_{\text{elapsed}} = (\text{now} - t_0) \pmod{20320\text{ms}}$). Fractional frame count claims are eliminated; temporal synchronization is maintained regardless of instantaneous client frame rates.
- **Hardware & Sensor Truthfulness:**
  - Exactly five monitored parameters: Temperature, Relative Humidity, Atmospheric Pressure, MQ-135 Gas Response, and Environmental Noise.
  - Verified ESP32 DevKit V1 hardware pins: BME280 (SDA: GPIO 21, SCL: GPIO 22; address 0x76/0x77 configurable, not asserted as confirmed without physical bench verification); MQ-135 (AOUT: GPIO 34, 12-bit SAR ADC1_CH6); INMP441 (SCK: GPIO 14, WS: GPIO 15, SD: GPIO 32).
  - All references to calibrated sound pressure level (dB SPL) are expunged; ambient noise is represented strictly as an uncalibrated relative environmental noise level visualization.
  - Sensor acquisition interval on local hardware operates asynchronously; the 15-second figure corresponds solely to ThingSpeak's cloud ingestion rate limit.
  - Zero particulate matter (PM) or AQI claims; zero unsupported pressure precision claims (0.16 Pa claim expunged).

---

## 2. Master Timeline Summary Table (10 Choreographed Scenes)

| Scene | Scene Title | Time Interval | Duration | Core Visual Subject | Camera Behavior & Spatial Dynamics |
|:---|:---|:---:|:---:|:---|:---|
| **Scene 00** | Hero Arrival | `0.00s – 1.80s` | 1.80s | Lush Tree Canopy Campus Photography (IIT Delhi Nature) | Initial origin lock $(X:0, Y:0, Z:0)$, zero initial velocity $\mathbf{0}$ |
| **Scene 01** | Observation / Media Expansion | `1.80s – 3.20s` | 1.40s | Media Container Expansion & Floating Telemetry Ribbon | Forward push ($Z: 0 \to +80\text{px}$), pan left ($X: 0 \to -20\text{px}$) |
| **Scene 02** | Editorial Feature Presentation | `3.20s – 4.80s` | 1.60s | Billy Huynh Cloud Horizon & Frosted Editorial Console | Lateral crane sweep to right ($X: -20\text{px} \to +80\text{px}$) |
| **Scene 03** | Asymmetric Dual-Panel Environmental Presentation | `4.80s – 6.80s` | 2.00s | Asymmetric Dual Panels & 24h Diurnal Pressure Spline | Centered framing ($Z: +30\text{px}$), spline stroke-dash draw |
| **Scene 04** | Staggered Four-Card Visual Gallery | `6.80s – 9.20s` | 2.40s | 4 Asymmetric Cards (Temp/Hum, Pres, Gas, Noise) | Pull-back ($Z: +30\text{px} \to -40\text{px}$), elevate $Y: -25\text{px}$ |
| **Scene 05** | Large Kinetic Typography | `9.20s – 11.20s` | 2.00s | Multi-Axis Kinetic Words (`OBSERVE`, `TRACE`, `PREDICT`) | High-speed lateral tracking ($X: -120\text{px} \to +120\text{px}$), pitch $+3^\circ$ |
| **Scene 06** | Minimal Centered Environmental Icon Emblems | `11.20s – 13.60s` | 2.40s | Minimal Animated Vector Emblems in Negative Space | Locked dead-center ($X:0, Y:0, Z:0$), internal ring rotation |
| **Scene 07** | Wide Feature Presentation | `13.60s – 15.60s` | 2.00s | 1680px Campus Landscape Vista & Compact Telemetry HUD | Backward crane, pitch downward ($Z: 0 \to +60\text{px}, \text{pitch}: +1^\circ$) |
| **Scene 08** | Layered Nine-Panel Spatial Product Showcase | `15.60s – 19.40s` | 3.80s | 9 Interface Panels Drawn from the 6 Core Pages | 3D orbital flythrough: rotateY ($-7^\circ \to +3^\circ$), rotateX ($+7^\circ \to +4^\circ$) |
| **Scene 09** | Return to Hero & Seamless Loop | `19.40s – 20.32s` | 0.92s | Radial Dispersion & Trajectory Return to Origin | Smooth deceleration to $(X:0, Y:0, Z:0)$; $\mathbf{S}(20.32\text{s}) \equiv \mathbf{S}(0.00\text{s})$ |

---

## 3. Exhaustive Scene-by-Scene Technical Choreography

### Scene 00: Hero Arrival (`0.00s – 1.80s`)
- **Exact Timeline Boundaries:** Start: $0.00\text{s}$ ($0\text{ms}$) — End: $1.80\text{s}$ ($1800\text{ms}$).
- **Camera Position & Movement:** Camera initializes exactly at the origin: $(X: 0\text{px}, Y: 0\text{px}, Z: 0\text{px})$ with pitch $0.0^\circ$, yaw $0.0^\circ$, roll $0.0^\circ$. Initial camera velocity is zero ($\mathbf{V}_0 = \mathbf{0}$). It maintains stable framing with subtle organic breathing ($Z: 0\text{px} \to +15\text{px}$).
- **Element-Level Movement:** 
  - Top navigation bar resolves from opacity $0.90 \to 1.0$ ($Y: 0\text{px}$). Live observation beacon pulses at $1.2\text{Hz}$.
  - Main hero container occupies its baseline frame: `clamp(340px, 68vw, 1280px)` by `clamp(220px, 58vh, 660px)` at $(X: 0\text{px}, Y: 0\text{px}, Z: 0\text{px})$ with opacity $1.0$.
  - Editorial headline ("Understand the environment. As it changes.") displays with crisp baseline prominence.
- **Scale & Rotation Transformations:** Hero photo container scale is $1.00$. Internal photographic surface (`cand_iit_delhi_lush_trees.jpg`, CC BY-SA 4.0) maintains scale $1.02$ with subtle internal drift ($1.02 \to 1.04$). Rotation is strictly neutral $0^\circ$.
- **Perspective & Depth Relationships:** Single-plane architectural framing centered within a $1500\text{px}$ stage perspective.
- **Entry & Exit Choreography:** Resolves smoothly from the loop terminal state without any visual jump. Dwells to establish authority. At $1.60\text{s}$, initiates forward expansion prep for Scene 01.
- **Transition Duration & Easing:** Duration: $1800\text{ms}$. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Overlapping Transitions:** Telemetry ribbon begins expansion pre-fade at $1.60\text{s}$.
- **Parallax Relationships:** Background canopy foliage shifts $+0.5\text{px/s}$ relative to foreground typography.
- **Seamless Loop Behavior:** Initial state at $0.00\text{s}$ matches Scene 09's terminal state at $20.32\text{s}$ across all transformation matrices, opacities, and velocities.

---

### Scene 01: Observation / Media Expansion (`1.80s – 3.20s`)
- **Exact Timeline Boundaries:** Start: $1.80\text{s}$ ($1800\text{ms}$) — End: $3.20\text{s}$ ($3200\text{ms}$).
- **Camera Position & Movement:** Camera pushes forward from $(Z: 0\text{px} \to +80\text{px})$ and tracks subtly leftward $(X: 0\text{px} \to -20\text{px})$.
- **Element-Level Movement:** 
  - Hero media container expands from `clamp(340px, 68vw, 1280px)` by `clamp(220px, 58vh, 660px)` to `clamp(360px, 82vw, 1560px)` by `clamp(240px, 78vh, 860px)`.
  - Floating 5-parameter telemetry ribbon dock slides up from container base ($Y: +40\text{px} \to 0\text{px}$) with frosted glass activation (`backdrop-filter: blur(14px)`).
  - Contextual observation drawer slides into view.
- **Scale & Rotation Transformations:** Container scale increases from $1.00$ to $1.02$. Image object-position drifts from `center 36%` to `center 34%`. Zero rotation.
- **Perspective & Depth Relationships:** 2-plane z-stack: Base photograph ($Z: 0\text{px}$) and elevated ribbon dock ($Z: +60\text{px}$).
- **Entry & Exit Choreography:** Staggered telemetry cell arrival (60ms interval per cell): Temp, Hum, Pres, Gas ADC, Rel. Noise. At $3.00\text{s}$, media container initiates soft cross-dissolve preparation.
- **Transition Duration & Easing:** Duration: $1000\text{ms}$. Easing: `cubic-bezier(0.25, 1, 0.5, 1)`.
- **Overlapping Transitions:** 200ms overlap with Scene 00 tail and Scene 02 head.
- **Parallax Relationships:** Ribbon dock offsets $+14\text{px}$ against the expanding photographic canvas.

---

### Scene 02: Editorial Feature Presentation (`3.20s – 4.80s`)
- **Exact Timeline Boundaries:** Start: $3.20\text{s}$ ($3200\text{ms}$) — End: $4.80\text{s}$ ($4800\text{ms}$).
- **Camera Position & Movement:** Lateral crane sweep to the right $(X: -20\text{px} \to +80\text{px}, Y: 0\text{px} \to -10\text{px})$, counter-tilting $-1.0^\circ$.
- **Element-Level Movement:** 
  - Hero greenery cross-fades into exclusive Billy Huynh cumulus cloud horizon (`param-pressure.webp`).
  - Right-side gradient scrim resolves (`linear-gradient(90deg, ...)`).
  - Editorial Integrated Console translates in from right ($X: +60\text{px} \to 0\text{px}$, opacity $0.0 \to 0.96$).
- **Scale & Rotation Transformations:** Cloud photograph scales from $1.05 \to 1.01$. Console rotation neutral $0^\circ$.
- **Perspective & Depth Relationships:** Cloud backdrop ($Z: -40\text{px}$), scrim ($Z: -10\text{px}$), frosted console ($Z: +50\text{px}$).
- **Entry & Exit Choreography:** Cross-dissolve entrance ($600\text{ms}$). Narrative callout explains atmospheric pressure changes and vertical air mass movement across campus outdoor grounds. At $4.60\text{s}$, console content begins upward translation.
- **Transition Duration & Easing:** Duration: $1200\text{ms}$. Easing: `cubic-bezier(0.4, 0, 0.2, 1)` for cross-fade; `cubic-bezier(0.16, 1, 0.3, 1)` for console arrival.
- **Overlapping Transitions:** Cloud horizon appears at $3.20\text{s}$ as Scene 01 drawer retracts.
- **Parallax Relationships:** Clouds drift $-18\text{px}$ horizontally while foreground console travels $+40\text{px}$.
- **Hardware Integration:** Displays verified BME280 I2C bus specifications (`SDA: GPIO 21, SCL: GPIO 22; configurable 0x76 / 0x77 address`).

---

### Scene 03: Asymmetric Dual-Panel Environmental Presentation (`4.80s – 6.80s`)
- **Exact Timeline Boundaries:** Start: $4.80\text{s}$ ($4800\text{ms}$) — End: $6.80\text{s}$ ($6800\text{ms}$).
- **Camera Position & Movement:** Re-centers to $(X: 0\text{px}, Y: 0\text{px}, Z: +30\text{px})$ with neutral rotation.
- **Element-Level Movement:** 
  - Layout morphs into asymmetric dual panels:
    * Left panel ($60\%$ width): Deep microclimate photographic feature.
    * Right panel ($40\%$ width): Live barometric telemetry console and 24-hr diurnal spline with dawn/dusk tidal curves.
- **Scale & Rotation Transformations:** Left panel scale $1.00$; Right panel scale $0.98$ with subtle $+0.5^\circ$ architectural alignment.
- **Perspective & Depth Relationships:** Left panel ($Z: +20\text{px}$), Right panel ($Z: +50\text{px}$).
- **Entry & Exit Choreography:** Opposing vertical entrances (Left from $-30\text{px}$, Right from $+30\text{px}$). 24-hour barometric spline draws via SVG `stroke-dashoffset` ($800\text{ms}$). Exits at $6.60\text{s}$ via soft outward translation.
- **Transition Duration & Easing:** Duration: $1100\text{ms}$. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Overlapping Transitions:** Cloud backdrop from Scene 02 dissolves into Ivory canvas between $4.80\text{s} - 5.20\text{s}$.
- **Parallax Relationships:** Differential vertical drift ($+8\text{px}$ left vs $-6\text{px}$ right).
- **Sensor Specification Compliance:** Focuses strictly on simple environmental pressure explanation based on Bosch BME280 datasheet (zero 0.16 Pa precision claims).

---

### Scene 04: Staggered Four-Card Visual Gallery (`6.80s – 9.20s`)
- **Exact Timeline Boundaries:** Start: $6.80\text{s}$ ($6800\text{ms}$) — End: $9.20\text{s}$ ($9200\text{ms}$).
- **Camera Position & Movement:** Camera pulls back along Z-axis $(Z: +30\text{px} \to -40\text{px})$ and elevates slightly $(Y: 0\text{px} \to -25\text{px})$.
- **Element-Level Movement:** 
  - Header ("Five Core Environmental Signals") settles in.
  - Four asymmetric cards enter via sequential waterfall cascade (120ms stagger):
    1. Card 1 (Wide, Temp/Hum with Luca Bravo canopy): $Y: +60\text{px} \to -12\text{px}$.
    2. Card 2 (Vertical, Pressure with Cederic X weather horizon): $Y: +80\text{px} \to +22\text{px}$.
    3. Card 3 (Tech, MQ-135 SnO2 blueprint with 12-bit SAR ADC schematic): $Y: +50\text{px} \to -18\text{px}$.
    4. Card 4 (Walkway, Relative Noise with Marius Ciocirlan shaded path): $Y: +90\text{px} \to +14\text{px}$.
- **Scale & Rotation Transformations:** Individual card scale $1.00$. Zero rotation.
- **Perspective & Depth Relationships:** Cards aligned on midground plane ($Z: 0\text{px}$) with pronounced Y-axis stagger offsets.
- **Entry & Exit Choreography:** 120ms sequential cascade ($6.80\text{s} - 7.60\text{s}$). Dwell displays verified readings and `SAMPLE DATA` badges. Exits at $9.00\text{s}$ via progressive motion blur.
- **Transition Duration & Easing:** Duration: $1200\text{ms}$. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Overlapping Transitions:** Header arrives as Scene 03 dual panels dissolve ($6.80\text{s} - 7.20\text{s}$).
- **Parallax Relationships:** Cards stagger velocities during pull-back, creating dynamic accordion sensation.
- **Sensor Invariants:** MQ-135 labeled as raw 12-bit ADC ($0-4095$ range on GPIO 34); INMP441 labeled as relative environmental noise index via I2S (SCK: 14, WS: 15, SD: 32). Zero calibrated sound pressure claims.

---

### Scene 05: Large Kinetic Typography (`9.20s – 11.20s`)
- **Exact Timeline Boundaries:** Start: $9.20\text{s}$ ($9200\text{ms}$) — End: $11.20\text{s}$ ($11200\text{ms}$).
- **Camera Position & Movement:** High-speed lateral tracking shot: camera glides rapidly across X-axis $(X: -120\text{px} \to +120\text{px})$ while pitching up $+3.0^\circ$.
- **Element-Level Movement:** 
  - Sculptural oversized kinetic typography sweeps across stage along multi-axis paths:
    * `OBSERVE` translates right-to-left at $180\text{px/s}$.
    * `TRACE` translates left-to-right at $140\text{px/s}$.
    * `PREDICT` translates right-to-left at $210\text{px/s}$.
    * `ENVORA` anchors dynamically in the center.
  - Technical micro-subtitles flank the typography, referencing the 5 monitored parameters (BME280 atmosphere, MQ-135 semiconductor gas sensing, INMP441 acoustic waveform).
- **Scale & Rotation Transformations:** Font size `clamp(5.5rem, 12vw, 11rem)`, weight 900. Aerodynamic skew of $-2.0^\circ$.
- **Perspective & Depth Relationships:** Text ribbons distributed across $Z: -100\text{px}$, $Z: 0\text{px}$, and $Z: +100\text{px}$.
- **Entry & Exit Choreography:** Rapid entrance ($9.20\text{s} - 9.80\text{s}$), brief focal dwell ($9.80\text{s} - 10.60\text{s}$), and acceleration into perimeter space ($10.60\text{s} - 11.20\text{s}$).
- **Transition Duration & Easing:** Duration: $1000\text{ms}$. Easing: `cubic-bezier(0.2, 0.9, 0.3, 1)`.
- **Overlapping Transitions:** Gallery cards from Scene 04 disperse into background as typography cuts through.
- **Parallax Relationships:** Text layers pass each other at distinct relative speeds.

---

### Scene 06: Minimal Centered Environmental Icon Emblems (`11.20s – 13.60s`)
- **Exact Timeline Boundaries:** Start: $11.20\text{s}$ ($11200\text{ms}$) — End: $13.60\text{s}$ ($13600\text{ms}$).
- **Camera Position & Movement:** Immediate arrest of camera motion: locks dead-center at $(X: 0\text{px}, Y: 0\text{px}, Z: 0\text{px})$ with $0.0^\circ$ pitch and yaw.
- **Element-Level Movement:** 
  - Typography clears into negative space. Minimal animated vector emblems manifest in dramatic negative space:
    1. Atmospheric isobaric ring & thermal flux lines (BME280).
    2. Concentric SnO2 crystal lattice & gas boundary vector (MQ-135).
    3. Harmonic relative acoustic noise waveform geometry (INMP441).
- **Scale & Rotation Transformations:** Emblems sized at `clamp(240px, 24vw, 320px)`. Hairline 1.5px strokes (`#667A3E` and `#3F4D27`). Continuous orbital rotation of internal rings at $6^\circ/\text{s}$.
- **Perspective & Depth Relationships:** Perfectly flat 2D graphical plane with soft ambient drop vignette (`rgba(41, 45, 34, 0.04)`).
- **Entry & Exit Choreography:** SVG path drawing (`stroke-dashoffset: 400 -> 0`, $700\text{ms}$). Emblems morph sequentially across the window, culminating in a combined triad geometry before collapsing into Scene 07.
- **Transition Duration & Easing:** Duration: $900\text{ms}$. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Overlapping Transitions:** Typography tails dissolve as emblems draw ($11.20\text{s} - 11.50\text{s}$).
- **Parallax Relationships:** Stationary foreground emblem against breathing background scrim.

---

### Scene 07: Wide Feature Presentation (`13.60s – 15.60s`)
- **Exact Timeline Boundaries:** Start: $13.60\text{s}$ ($13600\text{ms}$) — End: $15.60\text{s}$ ($15600\text{ms}$).
- **Camera Position & Movement:** Backward crane and downward pitch $(Z: 0\text{px} \to +60\text{px}, Y: -30\text{px} \to 0\text{px}, \text{pitch}: +4^\circ \to +1^\circ)$.
- **Element-Level Movement:** 
  - Emblems disperse radially. A sweeping 1680px architectural feature card expands across the screen:
    * Wide morning mist campus landscape photograph (`1040 × 620px`).
    * Integrated compact telemetry HUD overlay across bottom edge.
    * Headline: **"Microclimate Observation Across Campus Outdoor Grounds"** (strictly avoiding unsupported altitude monitoring claims).
    * Subtitle detailing multi-parameter environmental observation and cloud telemetry ingestion.
- **Scale & Rotation Transformations:** Card scale $0.94 \to 1.00$. Zero rotation.
- **Perspective & Depth Relationships:** Card at $Z: +40\text{px}$ over deep Ivory backing ($Z: -60\text{px}$).
- **Entry & Exit Choreography:** Card expands like an architectural shutter ($600\text{ms}$). At $15.20\text{s}$, card splits apart conceptually into multiple discrete application layers, preparing for Scene 08.
- **Transition Duration & Easing:** Duration: $1100\text{ms}$. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Overlapping Transitions:** Wide card expands directly from the focal point of the Scene 06 triad emblem.
- **Parallax Relationships:** Internal photograph moves opposite to card container movement.

---

### Scene 08: Layered Nine-Panel Spatial Product Showcase (`15.60s – 19.40s`)
- **Exact Timeline Boundaries:** Start: $15.60\text{s}$ ($15600\text{ms}$) — End: $19.40\text{s}$ ($19400\text{ms}$).
- **Camera Position & Movement:** 3D orbital crane maneuver:
  - Perspective distance: $1500\text{px}$.
  - Stage canvas rotated at `rotateX(7deg) rotateY(-7deg)`.
  - During the 3.8s flythrough, `rotateY` sweeps from $-7^\circ$ to $+3^\circ$, `rotateX` breathes from $+7^\circ$ to $+4^\circ$, and camera pushes forward $+70\text{px}$ along Z.
- **Element-Level Movement:** Nine interface panels drawn directly from the six core application screens (`dashboard.html`, `live-monitoring.html`, `historical-analysis.html`, `prediction.html`, `alerts.html`, `reports.html`) assemble across three distinct depth planes:
  - **Foreground ($Z = +140\text{px} \dots +260\text{px}$):**
    * *MQ-135 Prediction Engine ($Z = +260\text{px}$, scale $1.10$, rotateZ $-2.5^\circ$, box-shadow `0 32px 84px rgba(41,45,34,0.28)`):* Dominant anchor showing linear regression $y=mx+b$, slope formatted as `SLOPE m: +0.012 ADC/INTERVAL [SAMPLE DATA]`, standardized trend classification `STABLE` (or `RISING` / `FALLING`), and 12-bit ADC raw range $0-4095$.
    * *Main Dashboard ($Z = +190\text{px}$, scale $1.06$, rotateZ $+1.5^\circ$, box-shadow `0 28px 76px rgba(41,45,34,0.24)`):* Dominant anchor showing real-time telemetry tiles and live spline.
    * *Threshold Alerts Ledger ($Z = +140\text{px}$, scale $1.02$, rotateZ $-1.2^\circ$):* Chronological feed of alert events.
  - **Midground ($Z = -30\text{px} \dots +90\text{px}$):**
    * *Live Monitoring Matrix ($Z = +90\text{px}$, scale $0.98$, rotateZ $+2.5^\circ$).*
    * *System Continuum Card ($Z = +45\text{px}$, scale $0.96$, rotateZ $+1.0^\circ$).*
    * *Hardware Node Architecture Blueprint ($Z = +15\text{px}$, scale $0.95$, rotateZ $-2.0^\circ$):* BME280 (SDA: GPIO 21, SCL: GPIO 22, I2C), MQ-135 (AOUT: GPIO 34, SAR ADC1_CH6), INMP441 (SCK: GPIO 14, WS: GPIO 15, SD: GPIO 32, I2S Digital).
    * *Historical Analysis Ledger ($Z = -30\text{px}$, scale $0.93$, rotateZ $-3.2^\circ$).*
  - **Background ($Z = -180\text{px} \dots -110\text{px}$):**
    * *Campus Diurnal Reports ($Z = -110\text{px}$, scale $0.88$, rotateZ $+3.8^\circ$, opacity $0.92$).*
    * *Technical Specifications Console ($Z = -180\text{px}$, scale $0.85$, rotateZ $-4.0^\circ$, opacity $0.90$, edge-bleed).*
- **Scale & Rotation Transformations:** Calibrated individual card rotations ($-4.0^\circ$ to $+3.8^\circ$) preventing sterile grid alignment.
- **Perspective & Depth Relationships:** Full 440px depth volume ($Z = -180\text{px} \to +260\text{px}$).
- **Entry & Exit Choreography:** Panels fly in along calibrated vectors ($15.60\text{s} - 16.60\text{s}$), dwell through sweeping parallax ($16.60\text{s} - 19.00\text{s}$), and begin trajectory convergence on the Main Dashboard at $19.00\text{s}$.
- **Transition Duration & Easing:** Multi-point `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Overlapping Transitions:** Wide card from Scene 07 dissolves into the foreground Dashboard anchor at $15.60\text{s}$.
- **Parallax Relationships:** Governed by depth-velocity formula $V_{\text{app}} = V_{\text{cam}} \times \frac{D}{D-Z}$:
  - Foreground Prediction Engine ($Z = +260\text{px}$): Multiplier $\frac{1500}{1500 - 260} \approx 1.21\times$.
  - Foreground Main Dashboard ($Z = +190\text{px}$): Multiplier $\frac{1500}{1500 - 190} \approx 1.15\times$.
  - Midground Node Blueprint ($Z = +15\text{px}$): Multiplier $\frac{1500}{1500 - 15} \approx 1.01\times$.
  - Background Technical Specs ($Z = -180\text{px}$): Multiplier $\frac{1500}{1500 - (-180)} \approx 0.89\times$.

---

### Scene 09: Return to Hero & Seamless Loop (`19.40s – 20.32s`)
- **Exact Timeline Boundaries:** Start: $19.40\text{s}$ ($19400\text{ms}$) — End: $20.32\text{s}$ ($20320\text{ms}$).
- **Camera Position & Movement:** Camera decelerates its orbital flythrough and returns smoothly to the origin: $(X: 0\text{px}, Y: 0\text{px}, Z: 0\text{px})$ with pitch $0.0^\circ$, yaw $0.0^\circ$, roll $0.0^\circ$. Velocity approaches zero ($\mathbf{V} \to \mathbf{0}$) as $t \to 20.32\text{s}$.
- **Element-Level Movement:** 
  - Peripheral 8 panels disperse outward with radial blur.
  - Main Dashboard panel expands to match the exact dimensions (`clamp(340px, 68vw, 1280px)` by `clamp(220px, 58vh, 660px)`) of Scene 00's hero card.
- **Scale & Rotation Transformations:** Scale relaxes from $1.06$ to $1.00$, rotation returns from $+1.5^\circ$ to $0.0^\circ$.
- **Perspective & Depth Relationships:** 3D perspective flattens smoothly back into the 2D hero stage plane.
- **Entry & Exit Choreography:** Main Dashboard cross-dissolves seamlessly into Scene 00 hero photograph card (`cand_iit_delhi_lush_trees.jpg`). Telemetry values settle on baseline: Temp $22.4^\circ\text{C}$, Hum $48.2\%$, Pres $1013.2\text{ hPa}$, Gas $342\text{ ADC}$, Noise $46.5\text{ rel}$.
- **Transition Duration & Easing:** Duration: $920\text{ms}$. Easing: `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Overlapping Transitions:** Begins at $19.40\text{s}$ as Scene 08 concludes.
- **Seamless Mathematical Loop Closure ($T = 20.32\text{s} \equiv T = 0.00\text{s}$):**
  $$\mathbf{S}(20.32\text{s}) = \mathbf{S}(0.00\text{s}) \quad \text{and} \quad \left.\frac{d\mathbf{S}}{dt}\right|_{20.32\text{s}} = \left.\frac{d\mathbf{S}}{dt}\right|_{0.00\text{s}} = \mathbf{0}$$
  All DOM element transforms, opacities, camera vectors, and canvas geometries are mathematically identical to $0\text{ms}$, allowing continuous playback without visual popping or velocity discontinuity.

---

## 4. Hardware Pin Mapping & Data Contract Reference

| Sensor / Module | Interface | Locked ESP32 DevKit V1 Pins | Telemetry Range & Units | Invariant Specification Rule |
|---|---|---|---|---|
| **BME280** | I2C Bus | **SDA: GPIO 21, SCL: GPIO 22** | $-40\text{ to }85^\circ\text{C}$, $0-100\%$, $300-1100\text{ hPa}$ | Configurable address 0x76/0x77 (address unasserted until bench check); simple environmental barometry; zero 0.16 Pa precision claims. |
| **MQ-135** | Analog ADC | **AOUT: GPIO 34 (ADC1_CH6)** | $0 - 4095$ quantized integer (12-bit SAR ADC) | Strictly uncalibrated raw ADC reading. **ZERO PPM / ZERO AQI claims**. |
| **INMP441** | I2S Digital | **SCK: GPIO 14, WS: GPIO 15, SD: GPIO 32** | Relative environmental noise level index | Strictly relative environmental noise visualization. **ZERO calibrated sound pressure (dB SPL) claims**. Uncalibrated until firmware DSP RMS algorithm is characterized. |
| **Prediction** | Pure JS | $y = mx + b$ on historical raw readings | Trend: strictly **RISING**, **FALLING**, or **STABLE** | Linear regression on raw ADC response. Slope labeled `[SAMPLE DATA]`. **ZERO fabricated confidence percentages**. |

---

## 5. Playback Engine Specification (Normalized Elapsed Time & Modulo Looping)

The presentation engine executes via elapsed-time-based calculation rather than frame-stepping:

```javascript
/**
 * ENVORA Autonomous Presentation Engine
 * Architecture: High-resolution wall-clock elapsed time with modulo-based looping.
 * Note: Frame drops may occur on client hardware under GPU contention; elapsed-time binding
 * ensures temporal synchronization remains aligned with wall-clock time.
 */
(function() {
  'use strict';

  var TOTAL_DURATION_MS = 20320;
  var startTime = null;
  var isRunning = true;

  function tick(now) {
    if (!startTime) startTime = now;
    
    // Elapsed time calculation with mathematical modulo wrap
    var elapsedMs = (now - startTime) % TOTAL_DURATION_MS;
    var tau = elapsedMs / TOTAL_DURATION_MS; // Normalized progress [0.0, 1.0)

    // Publish normalized timeline progress to DOM root
    document.documentElement.style.setProperty('--timeline-tau', tau.toFixed(6));
    document.documentElement.style.setProperty('--timeline-ms', elapsedMs.toFixed(1) + 'ms');

    // Dispatch update event for dynamic SVG splines and micro-readouts
    window.dispatchEvent(new CustomEvent('envora-timeline-tick', {
      detail: { elapsedMs: elapsedMs, tau: tau }
    }));

    if (isRunning) {
      requestAnimationFrame(tick);
    }
  }

  // Public control API for external inspection or testing
  window.__ENVORA_TIMELINE__ = {
    durationMs: TOTAL_DURATION_MS,
    pause: function() { isRunning = false; },
    resume: function() { 
      if (!isRunning) {
        isRunning = true;
        startTime = performance.now() - (parseFloat(document.documentElement.style.getPropertyValue('--timeline-ms')) || 0);
        requestAnimationFrame(tick);
      }
    },
    seek: function(ms) {
      var clampedMs = Math.max(0, Math.min(TOTAL_DURATION_MS, ms));
      var tau = clampedMs / TOTAL_DURATION_MS;
      document.documentElement.style.setProperty('--timeline-tau', tau.toFixed(6));
      document.documentElement.style.setProperty('--timeline-ms', clampedMs.toFixed(1) + 'ms');
      window.dispatchEvent(new CustomEvent('envora-timeline-tick', {
        detail: { elapsedMs: clampedMs, tau: tau }
      }));
    }
  };

  requestAnimationFrame(tick);
})();
```
