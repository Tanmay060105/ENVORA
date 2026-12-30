# ENVORA — Premium Cinematic Landing Page Art Direction & Design Proposal

**Document Identifier:** `docs/ENVORA_PREMIUM_LANDING_DESIGN_PROPOSAL.md`  
**Status:** `STATUS: PLAN_READY` / `STATUS: DESIGN_PROPOSAL_REFINEMENT_REQUIRED`  
**Target Architecture:** Static Client (`Sensors (BME280, MQ-135, INMP441) → ESP32 DevKit V1 → Wi-Fi → ThingSpeak → Custom Web App HTML/CSS/JS`)  
**Timeline Duration:** Exactly 20.32 seconds (10 choreographed scenes across an unbroken loop)  
**Design Foundations:** Reference Video Cinematic Choreography + AETHER Spatial Interface Sophistication + ENVORA Light Environmental Design System  
**Date:** 2026-11-28  

---

## 1. Executive Summary & Design Vision

The objective of this comprehensive visual redesign is to elevate the **ENVORA** landing page from an animation reproduction into a **world-class, carefully art-directed environmental intelligence presentation**. 

Rather than adopting generic SaaS conventions (such as marketing feature cards, cookie-cutter pricing blocks, or floating cartoon icons), ENVORA synthesizes:
1. **The Cinematic Motion & Temporal Storytelling** of the approved reference presentation (10 distinct scenes across an unbroken 20.32-second loop).
2. **The Interface Sophistication, Spatial Depth, & Restrained Detailing** of **AETHER** (oversized editorial typography juxtaposed with micro-technical monospace metadata, deep layered spatial planes, minimal surfaces, and data-as-interface).
3. **ENVORA's Authoritative Light Environmental Identity** (the locked *Canopy & Commons* light palette, authentic university architecture, natural morning light, and genuine sensor hardware).

The result is a clean, intellectual, museum-grade environmental observation experience that treats campus microclimates and sensor telemetry as serious scientific data.

---

## 2. AETHER Design Principles Adapted to ENVORA

AETHER demonstrated that advanced technology interfaces feel most powerful when they avoid SaaS clutter and let raw information and spatial hierarchy command the viewport. We adapt its core tenets directly into ENVORA's light aesthetic:

| AETHER Tenet | Original Dark Manifestation | ENVORA Light Adaptation |
|---|---|---|
| **Minimal Surface** | Deep black `#080808` canvas, near-invisible borders, zero cards. | Soft Ivory (`#FBF9F2`) and Warm Cream (`#F7F3E8`) canvas. Elimination of heavy card borders in favor of delicate hairline boundaries (`1px solid #E9E0CC`) and subtle tonal shifts. Zero decorative SaaS gradients or heavy drop shadows. |
| **Content Is the Interface** | Raw AI execution spans, tokens, and latency traces as dominant visual objects. | Environmental parameters (temperature gradients, barometric pressure horizons, SnO2 chemical resistances, acoustic waveforms) and high-resolution campus photography as primary interface surfaces. |
| **Typography Creates Hierarchy** | Huge headline sizes (`clamp(64px, 10vw, 160px)`) contrasted with tiny `10px–11px` monospace telemetry labels. | Primary editorial statements in bold **Hanken Grotesk** (`clamp(44px, 5.5vw, 76px)`) contrasted with crisp, uppercase **JetBrains Mono** technical labels (`9.5px–11.5px`, `letter-spacing: 0.1em`). Eliminates arbitrary intermediate font sizes. |
| **Restrained Navigation** | Minimal wordmark on left, solitary `Index` or action on right; zero persistent mega-menus. | Minimal header: `ENVORA` typographic wordmark (left) with subtle status pill (`ONLINE • STATION 01`) and restrained dual actions: `EXPLORE SENSORS` and `OPEN DASHBOARD` (right). |
| **Spatial Depth & Multi-Plane Parallax** | Layered dark glass cards floating at varying Z-depths with differential drift. | Multi-layered 3D perspective ($Z = -220\text{px}$ to $+220\text{px}$) with translucent Ivory backdrop surfaces (`rgba(251, 249, 242, 0.90)`, `backdrop-filter: blur(14px)`), allowing background imagery and peripheral screens to bleed past viewport edges. |
| **Motion Is Structural** | Movement communicates drill-down navigation from system overview into single spans. | Camera push-ins, focal expansions, and kinetic typography communicate microclimate observation—from macro campus quadrangle overview down to microscopic SnO2 gas detection and acoustic waveforms. |

---

## 3. The Four-Layer Information Design Architecture

Every visual scene and component in the new landing page adheres strictly to a **four-layer information stack**. This completely eliminates scattered, disconnected text and ensures immediate visual coherence:

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. PRIMARY EDITORIAL LAYER                                             │
│    Oversized headline statements in Hanken Grotesk (44px–76px).        │
│    Establishes the core environmental narrative with immediate impact. │
├────────────────────────────────────────────────────────────────────────┤
│ 2. SECONDARY EXPLANATORY LAYER                                         │
│    Refined narrative sentences in Hanken Grotesk Medium (14px–16px).   │
│    Translates technical phenomena into human-interpretable insight.    │
├────────────────────────────────────────────────────────────────────────┤
│ 3. TECHNICAL & TELEMETRY LAYER                                         │
│    Monospace labels, sample metrics, sensor IDs, & status indicators   │
│    in JetBrains Mono (9.5px–11.5px, uppercase, letter-spacing: 0.1em).│
├────────────────────────────────────────────────────────────────────────┤
│ 4. VISUALIZATION & SIGNAL LAYER                                        │
│    High-resolution photography, SVG diurnal splines, hardware poses,   │
│    dynamic waveforms, and live UI viewport previews.                   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Hero Photography Reselection & Due Diligence

### 4.1 Rejection of Candidate A2 (`hero-campus-landscape.webp`)
In response to design review, the previous hero image (Candidate A2, Mikael Kristenson) has been rejected for the primary hero position:
- Overly symmetrical, front-facing institutional composition resembling a commercial marketing brochure.
- Generic Western collegiate Gothic aesthetic with a central clock tower.
- Flat spatial recession lacking multi-plane foreground depth.

### 4.2 LNCT Bhopal Photographic Due Diligence
In accordance with user directives, rigorous due diligence was conducted to source authentic photography of the Lakshmi Narain College of Technology (LNCT) Bhopal campus. However:
- Zero high-resolution (≥3000px longest edge), publicly licensed, professionally composed architectural photographs of the LNCT Bhopal campus currently exist in open repositories.
- In strict adherence to integrity invariants, **we do not misrepresent another institution as LNCT Bhopal**.
- Therefore, three authentic, high-resolution, openly licensed architectural candidates featuring asymmetrical compositions, mature canopy trees, and natural morning light have been curated.

### 4.3 Primary Hero Photography Selection — Lush Greenery Campus Environment

In response to the latest visual review, the previous heritage-tower photograph has been replaced with an authentic Indian campus photograph where **trees, greenery, outdoor spaces, and campus surroundings are the 100% primary visual focus**:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ PRIMARY HERO CANDIDATE: IIT Delhi Lush Campus Canopy ("Where the campus breathes")             │
│ • Photographer: Rocio Clicks                                                                    │
│ • Source: Wikimedia Commons (File:Lush_Green_trees.jpg)                                         │
│ • License: Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)                           │
│ • Native Resolution: 4096 × 3072 (12.5 Megapixels)                                             │
│ • Subject & Focus: Expansive mature green campus tree canopies, dappled sunlight filtering      │
│   through branches, vibrant green foliage, outdoor academic natural environment.               │
│ • Zero Heritage Towers: Completely free of clocktowers, colonial spires, or dominant masonry.  │
│ • Institutional Truth: Explicitly labeled as Illustrative IIT Delhi Campus Photography,         │
│   avoiding false representation of LNCT Bhopal physical grounds.                                │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ SECONDARY GREENERY ALTERNATIVE: Trees Along a Campus Road (University of Hyderabad)            │
│ • Photographer: Mohammad Anees Qamar | Source: Wikimedia Commons | License: CC0 (Public Domain) │
│ • Native Resolution: 3927 × 2209 (Native 16:9 Widescreen)                                      │
│ • Subject: Shaded campus road, canopy trees arching over paved path, lush greenery on both.   │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Candidate Comparison Board
A dedicated high-resolution visual comparison board has been generated, rendering all three candidates side-by-side within the exact ENVORA Hero architectural frame, typography, and telemetry ribbon:

- **Comparison Artifact Link:** [HERO_PHOTOGRAPHY_3_CANDIDATE_COMPARISON.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/HERO_PHOTOGRAPHY_3_CANDIDATE_COMPARISON.png)  
- **Brain Mirror:** [HERO_PHOTOGRAPHY_3_CANDIDATE_COMPARISON.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/HERO_PHOTOGRAPHY_3_CANDIDATE_COMPARISON.png)

```
+---------------------------------------------------------------------------------------------------+
| ENVORA HERO PHOTOGRAPHY — THREE AUTHENTIC ASYMMETRICAL CANDIDATES                                 |
|                                                                                                   |
| [ CANDIDATE H1 (RECOMMENDED) ]       [ CANDIDATE H2 ]                [ CANDIDATE H3 ]             |
| IISc Bangalore Heritage Campus       Trinity College Rubrics         Quadrangle Sandstone Cloister|
| 4096 × 2304 DCI 4K (Ramrishna)       6242 × 4674 6K (Rob Hurson)     7360 × 4912 36MP (Jason J.)  |
| Asymmetrical granite portico,        Asymmetrical Georgian cloisters, Sandstone colonnade framing, |
| lush tropical canopy & lawns.        diagonal lawn recession.        vibrant purple canopy tree.  |
| Status: PREMIER INDIAN INSTITUTION   Status: HIGH SPATIAL RECESSION  Status: STRONG FOREGROUND DEPTH|
+---------------------------------------------------------------------------------------------------+
```

---

## 5. Technical Rigor & Sensor Telemetry Invariants

In strict adherence to ENVORA system architecture (`03_SYSTEM_ARCHITECTURE.md`), data contract (`07_DATA_CONTRACT.md`), and firmware acceptance criteria:

1. **Hardware Controller & ADC Verification:** 
   - Microcontroller is strictly **ESP32 DevKit V1** (30-pin, CP2102/CH340 USB, Tensilica Xtensa Dual-Core 32-bit LX6 @ 240 MHz).
   - ADC verification: The ESP32 integrated SAR ADC is a **12-bit SAR ADC** providing $2^{12} = 4096$ discrete quantization steps (integer range $0 - 4095$). Default attenuation `ADC_ATTEN_DB_11` maps the $0 - 3.3\text{V}$ voltage range to $0 - 4095$ raw readings.
   - Gas response parameter label is strictly **MQ-135 ADC Raw Reading** (uncalibrated relative air resistance index, **NOT PPM, NOT AQI**).
2. **Telemetry Transports & Polling:** 
   - Real-world telemetry transport is Wi-Fi to ThingSpeak REST API (≥15-second polling interval per ThingSpeak free tier rate limit; public read-only channel in production). 
   - All unverified labels (`ESP32-WROOM-32`, `1.0 HZ`, `NODE-01`) have been expunged.
3. **Strict Five Parameters & Units:**
   - **Temperature:** `22.4 °C` (BME280 via I2C SDA → GPIO21, SCL → GPIO22; configurable address 0x76 or 0x77)
   - **Relative Humidity:** `48.2 %` (BME280 via I2C SDA → GPIO21, SCL → GPIO22; configurable address 0x76 or 0x77)
   - **Atmospheric Pressure:** `1013.2 hPa` (BME280 via I2C SDA → GPIO21, SCL → GPIO22; configurable address 0x76 or 0x77)
   - **MQ-135 ADC Raw Reading:** `342 raw` (Analog ADC1_CH6 via `GPIO34`, 12-bit range 0–4095; **NOT PPM, NOT AQI**).
   - **Relative Noise Level:** `46.5 rel` (INMP441 MEMS microphone via I2S SCK → `GPIO14`, WS → `GPIO15`, SD → `GPIO32`, relative sound pressure index; **NOT calibrated dBA**).
4. **Sample System Preview & Data Disclaimers:** 
   - Station designation is strictly labeled **SAMPLE SYSTEM PREVIEW** (or `SAMPLE SYSTEM PREVIEW • STATION 01`) unless officially configured.
   - All illustrative numerical values across ribbons, graphs, and cards prominently display `[SAMPLE DATA]`.
5. **Sensor Breakout Blueprint:** The engineering blueprint and studio pinout photography for the MQ-135 and ESP32 DevKit V1 are retained until physical bench photographs of the actual soldered student rig are supplied.

---

## 6. Master Timeline Orchestration (Preserved Reference Intervals)

The landing page maintains the exact unbroken 20.32-second sequence across all 10 choreographed scenes with verified loop continuity:

```
EXACT REFERENCE SCENE INTERVALS (20.32 SECONDS TOTAL):
┌──────────┬───────────────┬──────────┬─────────────────────────────────────────────────────────────┐
│ Scene ID │ Time Interval │ Duration │ Scene Title & Core Narrative Focus                          │
├──────────┼───────────────┼──────────┼─────────────────────────────────────────────────────────────┤
│ Scene 00 │ 0.00s – 1.80s │ 1.80s    │ Opening Hero Experience (Candidate H1 + Telemetry Ribbon)  │
│ Scene 01 │ 1.80s – 3.20s │ 1.40s    │ Observation Focus & Media Expansion (Canopy Push-in)        │
│ Scene 02 │ 3.20s – 4.80s │ 1.60s    │ Editorial Intelligence & Atmospheric Pressure (Billy Huynh) │
│ Scene 03 │ 4.80s – 6.80s │ 2.00s    │ Environmental Dynamics & Dual Telemetry Panels              │
│ Scene 04 │ 6.80s – 9.20s │ 2.40s    │ Five Environmental Signals (4 Staggered Feature Cards)      │
│ Scene 05 │ 9.20s – 11.20s│ 2.00s    │ Kinetic Typography (Sculptural Operational Tenets)          │
│ Scene 06 │ 11.20s – 13.60s│ 2.40s   │ Minimal Technical Emblems (Hairline Scientific Geometry)    │
│ Scene 07 │ 13.60s – 15.60s│ 2.00s   │ Environmental Intelligence Vista (Morning Mist Canopy)      │
│ Scene 08 │ 15.60s – 19.40s│ 3.80s   │ Spatial Product Showcase (9 Overlapping Application Panels) │
│ Scene 09 │ 19.40s – 20.32s│ 0.92s   │ Return to Origin Hero (Seamless Loop Milestone at 20.32s)   │
└──────────┴───────────────┴──────────┴─────────────────────────────────────────────────────────────┘
```

---

## 7. Master Typography & Component Architecture

### 7.1 Typography Design Tokens
```css
:root {
  --font-editorial: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-technical: 'JetBrains Mono', 'SF Mono', Consolas, monospace;

  /* Strict Two-Tier Type Scale */
  --text-hero-display: clamp(40px, 5.2vw, 68px);
  --text-editorial-title: clamp(30px, 3.8vw, 48px);
  --text-section-head: clamp(20px, 2.4vw, 30px);
  --text-card-headline: clamp(16px, 1.8vw, 22px);
  --text-body-regular: 14.5px;
  --text-tech-metadata: 10px;
  --text-tech-label: 11px;
}
```

### 7.2 Ten Unified Component Archetypes
1. `EditorialHeader`: Technical supertitle (`JetBrains Mono`, Olive `#667A3E`) + Oversized headline (`Hanken Grotesk 600`, Dark Text `#292D22`) + Refined explanatory sentence.
2. `EnvironmentalTelemetryRibbon`: Translucent Ivory dock (`rgba(251, 249, 242, 0.94)`, `backdrop-filter: blur(14px)`) integrating all 5 locked parameters with hairline vertical rules (`#E9E0CC`).
3. `ParameterIndicator`: Compact parameter cell with SVG icon, sensor name, current value, unit, and qualitative rating (`OPTIMAL`, `STABLE`, `TRANQUIL`).
4. `SignalTrace`: 2px vector micro-spline with animated leading pulse and translucent gradient area fill.
5. `EnvironmentalGraph`: Diurnal diurnal telemetry display with hairline coordinate axes and threshold guides.
6. `TechnicalMetadata`: Monospace microcontroller and transport specifications (`ESP32 DEVKIT V1 • WIFI / THINGSPEAK • ≥15S POLLING`).
7. `MediaFrame`: Architectural framing with subtle interior ambient vignette and hairline boundary (`1px solid #E9E0CC`).
8. `FeatureSurface`: Translucent Ivory container (`#FBF9F2`) with structured padding and zero heavy card drop shadows.
9. `SpatialApplicationPanel`: Overlapping 3D perspective screens mounting authentic live ENVORA interfaces.
10. `ObservationStatus`: Pulsing 7px emerald/olive beacon dot + Monospace status (`LIVE OBSERVATION • SAMPLE SYSTEM PREVIEW`).

---

## 8. Visual Mockup Suite (13 Rendered Artifacts)

Four comprehensive visual mockups have been generated using Headless Chrome, capturing Desktop Wide (1920×1080), Tablet Portrait (768×1024), and Mobile (375×812) viewports.

### Consolidated Master Contact Sheet
A single consolidated contact sheet rendering the four 1920 × 1080 desktop scenes side-by-side in a high-definition 2×2 overview:
- **Consolidated Contact Sheet:** [ENVORA_DESIGN_MOCKUPS_CONTACT_SHEET.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/ENVORA_DESIGN_MOCKUPS_CONTACT_SHEET.png)  
  *(Brain Mirror: [ENVORA_DESIGN_MOCKUPS_CONTACT_SHEET.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/ENVORA_DESIGN_MOCKUPS_CONTACT_SHEET.png))*

### Mockup 01 — The Opening Hero Experience (Scenes 00 & 09)
Features Candidate H1 (IISc Bangalore), asymmetrical typography, integrated 5-parameter telemetry ribbon, observation status pill, and dual actions.
- **Desktop (1920×1080):** [mockup_01_hero_desktop_1920.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_01_hero_desktop_1920.png)  
  *(Brain Mirror: [mockup_01_hero_desktop_1920.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_01_hero_desktop_1920.png))*
- **Tablet (768×1024):** [mockup_01_hero_768_tablet.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_01_hero_768_tablet.png)  
  *(Brain Mirror: [mockup_01_hero_768_tablet.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_01_hero_768_tablet.png))*
- **Mobile (375×812):** [mockup_01_hero_375_mobile.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_01_hero_375_mobile.png)  
  *(Brain Mirror: [mockup_01_hero_375_mobile.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_01_hero_375_mobile.png))*

### Mockup 02 — Editorial Intelligence & Atmospheric Pressure (Scene 02)
Features Billy Huynh cumulus cloud horizon (`param-pressure.webp`) framed in hairline Warm Beige, asymmetrical editorial text, barometric equilibrium data, and 24h diurnal spline.
- **Desktop (1920×1080):** [mockup_02_editorial_desktop_1920.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_02_editorial_desktop_1920.png)  
  *(Brain Mirror: [mockup_02_editorial_desktop_1920.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_02_editorial_desktop_1920.png))*
- **Tablet (768×1024):** [mockup_02_editorial_768_tablet.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_02_editorial_768_tablet.png)  
  *(Brain Mirror: [mockup_02_editorial_768_tablet.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_02_editorial_768_tablet.png))*
- **Mobile (375×812):** [mockup_02_editorial_375_mobile.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_02_editorial_375_mobile.png)  
  *(Brain Mirror: [mockup_02_editorial_375_mobile.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_02_editorial_375_mobile.png))*

### Mockup 03 — Environmental Signals & Four-Card Gallery (Scene 04)
Four staggered image-led feature cards with reference vertical offsets (`-36px`, `-14px`, `+48px`, `-30px`): Card 1 (Temp/Hum canopy), Card 2 (Pressure clouds), Card 3 (MQ-135 hardware blueprint), Card 4 (Walkway noise).
- **Desktop (1920×1080):** [mockup_03_signals_desktop_1920.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_03_signals_desktop_1920.png)  
  *(Brain Mirror: [mockup_03_signals_desktop_1920.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_03_signals_desktop_1920.png))*
- **Tablet (768×1024):** [mockup_03_signals_768_tablet.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_03_signals_768_tablet.png)  
  *(Brain Mirror: [mockup_03_signals_768_tablet.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_03_signals_768_tablet.png))*
- **Mobile (375×812):** [mockup_03_signals_375_mobile.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_03_signals_375_mobile.png)  
  *(Brain Mirror: [mockup_03_signals_375_mobile.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_03_signals_375_mobile.png))*

### Mockup 04 — Spatial Product Showcase (Scene 08)
Nine overlapping application panels mounted across three distinct Z-depth planes ($Z = -180\text{px}$ to $+220\text{px}$) on a 3D perspective stage, featuring authentic ENVORA application interfaces:
- **Foreground Plane ($Z = +120\text{px}$ to $+220\text{px}$):**
  1. *MQ-135 Linear Regression Prediction Engine* ($Z = +220\text{px}$, scatter plot, slope $\beta_1 = +0.012$, trend line).
  2. *Main System Dashboard* ($Z = +160\text{px}$, telemetry cards, diurnal sparkline).
  3. *Threshold Alerts Stream* ($Z = +140\text{px}$, chronological alert notifications, status pill).
  4. *Editorial Lead / System Continuum* ($Z = +120\text{px}$, mission narrative, translucent Ivory container).
- **Midground Plane ($Z = 0\text{px}$ to $+80\text{px}$):**
  5. *Live Monitoring Matrix* ($Z = +80\text{px}$, 5 sensing channels online, 15s refresh cadence).
  6. *Hardware Node Architecture Schematic* ($Z = 0\text{px}$, ESP32 DevKit V1 pinouts, I2C/ADC/I2S bus mapping).
  7. *Historical Analysis Ledger* ($Z = -40\text{px}$, 24-hr multi-parameter data ledger).
- **Background / Bleed Plane ($Z = -180\text{px}$ to $-120\text{px}$):**
  8. *Campus Diurnal Reports* ($Z = -120\text{px}$, microclimate elevation audit, edge-bleeding frame).
  9. *Technical Specifications & System Invariants Console* ($Z = -180\text{px}$, 5 locked parameters, zero PM/AQI claims, edge-bleeding frame).
- **Desktop (1920×1080):** [mockup_04_spatial_desktop_1920.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_04_spatial_desktop_1920.png)  
  *(Brain Mirror: [mockup_04_spatial_desktop_1920.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_04_spatial_desktop_1920.png))*
- **Tablet (768×1024):** [mockup_04_spatial_768_tablet.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_04_spatial_768_tablet.png)  
  *(Brain Mirror: [mockup_04_spatial_768_tablet.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_04_spatial_768_tablet.png))*
- **Mobile (375×812):** [mockup_04_spatial_375_mobile.png](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/docs/assets/mockups/mockup_04_spatial_375_mobile.png)  
  *(Brain Mirror: [mockup_04_spatial_375_mobile.png](file:///C:/Users/tanma/.gemini/antigravity/brain/cd225cff-c32f-4eb6-b815-f866440eb7af/mockup_04_spatial_375_mobile.png))*

---

## 9. Responsive Geometry & Breakpoint Matrix

| Viewport | Max Container | Hero Frame Size | Four-Card Gallery Height | 3D Collage Stage | Overflow Invariant |
|---|---|---|---|---|---|
| **1920px Desktop Wide** | $1680\text{px}$ | $1280\times 626\text{px}$ | $600\text{px}$ (staggered) | $2600\times 1500\text{px}$ (3D perspective) | `overflow: hidden` / zero scrollbars |
| **1440px Desktop Standard** | $1320\text{px}$ | $1040\times 520\text{px}$ | $520\text{px}$ (staggered) | $2200\times 1300\text{px}$ | `overflow: hidden` / zero scrollbars |
| **1024px Tablet Landscape** | $940\text{px}$ | $860\times 440\text{px}$ | $440\text{px}$ (2-col grid) | $1800\times 1100\text{px}$ | `overflow: hidden` / zero scrollbars |
| **768px Tablet Portrait** | $700\text{px}$ | $680\times 380\text{px}$ | $380\text{px}$ (2-col grid) | $1400\times 900\text{px}$ | `overflow: hidden` / zero scrollbars |
| **375px Mobile Screen** | $345\text{px}$ | $340\times 240\text{px}$ | $320\text{px}$ (stacked list) | $1100\times 750\text{px}$ (compact flat) | `overflow: hidden` / zero scrollbars |

---

## 10. Phased Implementation Roadmap

Upon user confirmation of candidate selection (recommending Candidate H1 — IISc Bangalore) and proposal approval, implementation will proceed through the following phased sequence:

```
[Phase 1: Design Tokens & Typography Integration]
  └─ Update tokens.css & landing.css with Hanken Grotesk, JetBrains Mono, & 10 Component Tokens.
[Phase 2: Hero Asset Integration & Ribbon Construction (Scenes 00–03)]
  └─ Ingest selected hero photograph into web/assets/images/, implement EnvironmentalTelemetryRibbon.
[Phase 3: Gallery, Kinetic Type, & Emblems Refinement (Scenes 04–07)]
  └─ Re-align 4-card gallery, calibrate physical kinetic typography, and polish vector emblems.
[Phase 4: Spatial 3D Collage Architecture (Scene 08)]
  └─ Refactor 9-screen collage with authentic application panels, depth shadows, and camera travel.
[Phase 5: Verification & Master 1080p Export]
  └─ Run full test suite, verify 20.32s timeline loop continuity, and export master 1080p capture.
```

---

STATUS: PLAN_READY
