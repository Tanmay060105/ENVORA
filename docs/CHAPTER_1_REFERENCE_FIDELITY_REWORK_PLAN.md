# ENVORA Chapter 1: Major Visual Fidelity Rework Implementation Plan

**Document ID:** `docs/CHAPTER_1_REFERENCE_FIDELITY_REWORK_PLAN.md`  
**Status:** `STATUS: PLAN_READY`  
**Primary Source of Truth:** `WhatsApp_Video_2026-11-25_at_4.58.46_PM.mp4` (Duration: 20.32s, 30 FPS)  
**Target Design Aesthetic:** *Canopy & Commons* Premium Product Film (Light Theme: `#FBF9F2`, `#F7F3E8`, `#E9E0CC`, `#3F4D27`, `#667A3E`)  

---

## 1. Executive Summary & Problem Diagnosis

A direct frame-by-frame audit of the original reference product film (`WhatsApp_Video_2026-11-25_at_4.58.46_PM.mp4`) against the current ENVORA landing page revealed significant visual and compositional divergence:

| Metric / Dimension | Original Reference Film | Current ENVORA Landing Page | Rework Target |
|---|---|---|---|
| **Viewport Utilization** | 75%–95% active surface area across all scenes | 30%–45% active area; severe central clustering | **78%–92%** intentional viewport occupancy |
| **Hero Media Frame** | 70% width, 55% height ($1180\times 620\text{px}$ scale) | 43% width, 40% height ($840\times 440\text{px}$) | **$1180\times 620\text{px}$** (61.5% W, 57.4% H) |
| **Photographic Impact** | Large, dominant framing; integrated into composition | Small card thumbnails; isolated in empty space | Substantial editorial media canvases |
| **Dual Panels (Scene 03)** | Two massive panels ($760\times 660\text{px}$) filling 85% width | Two small floating cards ($480\times 340\text{px}$) | Two **$780\times 680\text{px}$** asymmetric panels |
| **Gallery Cards (Scene 04)** | Four tall staggered cards ($360\times 520\text{px}$) + narrative | Four small horizontal boxes in flat row | Four tall **$380\times 540\text{px}$** staggered cards |
| **Kinetic Typography (05)** | Giant typography sweeping boundaries | Centered, modest text crossfade | **140px** dynamic multi-axis kinetic sweep |
| **3D Collage (Scene 08)** | Dense, edge-to-edge multi-depth tapestry | 6 small cards floating in open circle | **9 overlapping screens** bleeding off viewport |
| **Motion Continuity** | Continuous 3D camera pan, push-in, and tracking | Discrete opacity-based crossfades | Continuous fluid 3D spatial camera motion |

---

## 2. Visual Reference Comparison by Scene

All 10 scenes have been audited directly by extracting exact frame pairs at corresponding timestamps:

```
docs/assets/comparisons/
  ├── audit_scene_00.jpg (Hero Opening)
  ├── audit_scene_01.jpg (Frame Expansion)
  ├── audit_scene_02.jpg (Editorial Feature)
  ├── audit_scene_03.jpg (Dual Feature Panels)
  ├── audit_scene_04.jpg (Staggered Gallery)
  ├── audit_scene_05.jpg (Kinetic Typography)
  ├── audit_scene_06.jpg (Environmental Emblem)
  ├── audit_scene_07.jpg (Wide Feature Presentation)
  ├── audit_scene_08.jpg (Grand 3D Product Collage)
  └── audit_scene_09.jpg (Seamless Return to Hero)
```

---

## 3. Scene-by-Scene Architectural Specifications

### Scene 00 — Opening Hero (0.00s – 1.80s)
- **Reference Composition**: The primary device/media frame is prominently anchored in the lower-middle viewport, occupying 70% of horizontal space. The headline and CTAs are closely tied to the frame with tight vertical grouping.
- **Current Failure**: Media frame is restricted to $840\times 440\text{px}$ with 540px empty margins on both sides and an awkward 120px gap below the buttons.
- **Proposed Composition**:
  - Scale `.frame-hero` to **$1180\times 620\text{px}$** (desktop 1920×1080).
  - Headline: `3.75rem` (`60px`), tight `1.08` line-height.
  - CTAs repositioned with `margin-bottom: 2rem` directly above the hero frame.
  - Integrated HUD: Top and bottom frosted-glass telemetry ribbons (`rgba(251,249,242,0.85)` / backdrop blur `12px`) embedded directly inside the media canvas.
  - Image: [hero-campus-landscape.webp](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/web/assets/images/hero-campus-landscape.webp) (Mikael Kristenson, 2560px master WebP) at `object-position: center 45%`.
  - Viewport Occupancy: **72%**.

### Scene 01 — Media Frame Expansion (1.80s – 3.20s)
- **Reference Composition**: Media frame expands dramatically toward the viewer while camera translates forward, filling almost the entire viewport.
- **Current Failure**: Modest resize to 1000px, remaining centered and detached.
- **Proposed Composition**:
  - Media frame expands from $1180\times 620\text{px}$ to **$1560\times 860\text{px}$** (81.25% viewport width, 79.6% viewport height).
  - Camera translation: `transform: translate3d(0, -15px, 140px)`.
  - Drawer transition: Contextual telemetry drawer slides smoothly out from the right flank of the expanding frame ($380\text{px}$ width), displaying real-time sensor stream rates without obscuring the campus facade.

### Scene 02 — Editorial Feature (3.20s – 4.80s)
- **Reference Composition**: Asymmetric quad layout spanning the full width. Top-left: Large bold headline. Top-right: Concise editorial paragraph. Lower-left/center: Massive landscape visual ($960\times 580\text{px}$). Lower-right: Independent feature explanation block matching the image height.
- **Current Failure**: Small cloud image and two floating cards marooned in blank beige space.
- **Proposed Composition**:
  - Container width: **$1680\text{px}$** (87.5% viewport width).
  - Landscape image: **$1040\times 580\text{px}$** featuring [param-pressure.webp](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/web/assets/images/param-pressure.webp) (Billy Huynh sky/atmosphere).
  - Right feature card: **$580\times 580\text{px}$** (`.editorial-quad-feature`) with warm ivory background, olive icon badge, headline, and telemetry log table.
  - Viewport Occupancy: **84%**.

### Scene 03 — Dual Feature Panels (4.80s – 6.80s)
- **Reference Composition**: Two giant, towering feature panels side-by-side ($760\times 660\text{px}$ each) occupying 85% of total screen width. Panel A: telemetry visualization below text. Panel B: controls/circuit above text.
- **Current Failure**: Two small $480\times 340\text{px}$ cards looking like generic dashboard widgets.
- **Proposed Composition**:
  - Two panels, each **$780\times 680\text{px}$** with 40px inter-panel gap (Total width: $1600\text{px}$).
  - Panel A (Atmospheric Conditions): Top: 3-parameter status chips + title + description. Bottom: Giant high-resolution SVG telemetry graph ($720\times 360\text{px}$) with temperature diurnal spline, humidity fill, and barometric isobar.
  - Panel B (Gas Sensor Response & Noise): Top: Authentic MQ-135 semiconductor circuit blueprint ($720\times 360\text{px}$) with SnO2 sensor schematic, pinouts, and acoustic wave envelope. Bottom: Title + description + circular MQ-135 sensor icon motif.
  - Viewport Occupancy: **86%**.

### Scene 04 — Staggered Four-Card Gallery (6.80s – 9.20s)
- **Reference Composition**: Prominent editorial header. Four tall vertical cards with staggered vertical offsets. Large images dominate each card. Below the gallery, a supporting editorial narrative.
- **Current Failure**: Four horizontal mini-cards in a rigid flat line.
- **Proposed Composition**:
  - Gallery container: **$1680\text{px}$** width.
  - Four cards: **$380\times 540\text{px}$** each.
  - Staggered vertical translation:
    - Card 1 (Temp & Humidity): `translateY(-24px)`
    - Card 2 (Atmospheric Pressure): `translateY(-12px)`
    - Card 3 (MQ-135 Hardware): `translateY(+36px)` (Lower offset)
    - Card 4 (Environmental Noise): `translateY(-24px)`
  - Photographic height within card: **$320\text{px}$** (60% card height) using approved production assets (`param-temperature`, `param-pressure`, `cand-E_placeholder`, `param-noise` tree-lined walkway).
  - Bottom narrative: Full-width supporting narrative tile ($1180\times 80\text{px}$) with olive spark indicator.
  - Viewport Occupancy: **88%**.

### Scene 05 — Kinetic Typography (9.20s – 11.20s)
- **Reference Composition**: Giant, bold typography moving dynamically across viewport boundaries with multi-axis trajectory.
- **Current Failure**: Subdued, static crossfading text.
- **Proposed Composition**:
  - Font size: `clamp(6.5rem, 12vw, 11rem)` (`140px` nominal).
  - Kinetic Choreography:
    - `OBSERVE`: Enters from `translateX(-120vw)` at high velocity, snaps into center, glides smoothly with subtle letter-spacing expansion.
    - `TRACE`: Enters from `translateX(120vw)` with `translateY(-40px)` tilt, settling into baseline.
    - `PREDICT`: Rises from `translateY(110vh)` with upward scale and settles into crisp readable state.
    - `ENVORA`: Centers with `scale(0.3) -> scale(1.0) -> scale(1.05)`, deep olive gradient wash, and high-tech subheading lockup.
  - Layered watermarks: Ghost typography (`opacity: 0.06`, size 240px) drifting in background.

### Scene 06 — Environmental Icon Sequence (11.20s – 13.60s)
- **Reference Composition**: Isolated central emblem in intentional, dramatic negative space, morphing smoothly through expressive geometric states.
- **Current Failure**: Small SVG emblem cluttered by excessive secondary badges.
- **Proposed Composition**:
  - Central Emblem scale: **$280\times 280\text{px}$** (expanded from 160px).
  - SVG Morphing Paths:
    1. Thermal Contour (expanding concentric isotherms)
    2. Barometric Wave (sinusoidal pressure ridge)
    3. Gas Sensor Response (SnO2 semiconductor lattice with ion diffusion)
    4. Acoustic Waveform (radial environmental sound envelope)
  - Animated stroke drawing (`stroke-dasharray` / `stroke-dashoffset`) and color cross-fade in olive and sage accents.

### Scene 07 — Wide Feature Presentation (13.60s – 15.60s)
- **Reference Composition**: Asymmetric split. Left: 4 feature blocks. Right: Enormous media frame with telemetry overlay.
- **Current Failure**: Centered card hiding photographic quality.
- **Proposed Composition**:
  - Container width: **$1680\text{px}$**.
  - Left Column ($580\text{px}$): Editorial statement + 4 clean feature tiles (Thermal Equilibrium, Barometric Frontiers, Gas Adsorption, Acoustic Envelope).
  - Right Column ($1040\times 640\text{px}$): Expansive rectangular media frame displaying [param-humidity.webp](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/web/assets/images/param-humidity.webp) (Aaron Burden dew droplets) with embedded compact telemetry HUD.
  - Viewport Occupancy: **85%**.

### Scene 08 — Grand 3D Product Collage (15.60s – 19.40s)
- **Reference Composition**: Dense, edge-to-edge multi-depth tapestry of full product interfaces and website panels. Panels overlap, bleed off screen edges, and have distinct rotational perspective.
- **Current Failure**: 6 tiny cards in an open circle with 60% empty space.
- **Proposed Composition**:
  - Canvas Grid: **$2600\times 1600\text{px}$** spanning across 3 3D depth planes ($Z = -280\text{px}, 0\text{px}, +140\text{px}$):
    1. **Dashboard** (Foreground center, $880\times 540\text{px}$, $Z = +120\text{px}$, $\text{rot} -2^\circ$)
    2. **Live Monitoring** (Left midground, $760\times 480\text{px}$, $Z = -40\text{px}$, bleeding off left margin)
    3. **Historical Analysis** (Top center, $920\times 520\text{px}$, $Z = -150\text{px}$, bleeding off top margin)
    4. **Prediction Engine** (Right foreground, $820\times 500\text{px}$, $Z = +80\text{px}$, $\text{rot} +3^\circ$)
    5. **Alerts & Thresholds** (Bottom center, $800\times 480\text{px}$, $Z = 0\text{px}$, bleeding off bottom margin)
    6. **Diurnal Reports** (Far top-right, $720\times 440\text{px}$, $Z = -220\text{px}$)
    7. **Hardware Node Telemetry** (Top-left background, $680\times 400\text{px}$, $Z = -280\text{px}$)
    8. **Editorial Typography Panel** (Mid-right, $600\times 360\text{px}$, $Z = -80\text{px}$)
    9. **System Architecture Blueprint** (Bottom-left background, $720\times 420\text{px}$, $Z = -240\text{px}$)
  - Camera Choreography: Continuous cinematic 3D flight `translate3d(-80px, 30px, 280px) rotateX(5deg) rotateY(-7deg) -> translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)`.
  - Viewport Occupancy: **95%** (true edge-to-edge immersion).

### Scene 09 — Seamless Hero Return (19.40s – 20.32s)
- **Reference Composition**: Central panel gracefully flies back into the exact opening hero frame geometry.
- **Proposed Composition**: Smooth camera pullback smoothly docking into the enlarged $1180\times 620\text{px}$ hero frame at `center 45%` with identical position, proportions, and zero loop stutter.

---

## 4. Animation Choreography & Camera Matrix

| Timestamp | Scene | Camera Position & Transform | Frame Dimensions | Primary Action |
|---|---|---|---|---|
| `0.00s–1.80s` | Scene 00 | `translate3d(0, 0, 0)` | $1180\times 620\text{px}$ | Stable hero opening; subtle atmospheric drift |
| `1.80s–3.20s` | Scene 01 | `translate3d(0, -15px, 140px)` | $1180\to 1560\text{px}$ | Camera push-in; media frame expansion |
| `3.20s–4.80s` | Scene 02 | `translate3d(-40px, 0, 40px)` | $1040\times 580\text{px}$ | Asymmetric pan to wide landscape + feature card |
| `4.80s–6.80s` | Scene 03 | `translate3d(0, 0, 20px)` | $780\times 680\text{px}$ ($\times 2$) | Dual towering panels glide into place |
| `6.80s–9.20s` | Scene 04 | `translate3d(20px, 0, 0)` | $380\times 540\text{px}$ ($\times 4$) | Staggered card gallery entrance with parallax |
| `9.20s–11.20s` | Scene 05 | `translate3d(0, 0, 80px)` | Full Viewport | Multi-axis kinetic typography sweeps |
| `11.20s–13.60s` | Scene 06 | `translate3d(0, 0, 0)` | $280\times 280\text{px}$ | Centered isolated emblems with stroke drawing |
| `13.60s–15.60s` | Scene 07 | `translate3d(40px, 0, 30px)` | $1040\times 640\text{px}$ | Wide feature split glide and telemetry reveal |
| `15.60s–19.40s` | Scene 08 | `translate3d(-80px, 30px, 280px) rotateX(5deg) rotateY(-7deg)` | $2600\times 1600\text{px}$ | Grand 3D product collage fly-through |
| `19.40s–20.32s` | Scene 09 | Pullback to `translate3d(0, 0, 0)` | $1180\times 620\text{px}$ | Seamless return and loop alignment |

---

## 5. Responsive Adaptation Matrix

| Viewport Width | Hero Frame Size | Scene 03 Panels | Scene 04 Cards | Scene 08 Collage Layout |
|---|---|---|---|---|
| **1920px (Desktop Pro)** | $1180\times 620\text{px}$ | Two $780\times 680\text{px}$ | 4 staggered cards ($380\text{px}$) | 9 overlapping screens in 3 depth planes |
| **1440px (Desktop Std)** | $1020\times 540\text{px}$ | Two $680\times 600\text{px}$ | 4 staggered cards ($320\text{px}$) | 9 screens slightly scaled ($0.88\times$) |
| **1024px (Tablet Land)** | $840\times 480\text{px}$ | Two $480\times 540\text{px}$ | 4 cards ($230\text{px}$) | 6 core screens, reduced depth spread |
| **768px (Tablet Port)** | $700\times 420\text{px}$ | Stacked ($700\times 480\text{px}$) | $2\times 2$ grid ($330\text{px}$) | 4 prominent screens with gentle tilt |
| **375px (Mobile)** | $345\times 230\text{px}$ | Single stacked ($345\text{px}$) | Vertical scroll/carousel ($320\text{px}$) | 3 stacked foreground panels |

---

## 6. Files Expected to Change

1. [web/css/landing.css](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/web/css/landing.css):
   - Overhaul sizing variables and section layout bounds from narrow clamps to spacious, prominent viewport-scale containers.
   - Restyle `.frame-hero` to $1180\times 620\text{px}$ base.
   - Refactor `.editorial-quad-grid`, `.dual-feature-panels`, `.staggered-gallery-grid`, and `.perspective-collage-canvas` for dense, immersive presentation.
   - Implement staggered card offsets, kinetic typography styling, and expanded 3D collage matrix.
2. [web/index.html](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/web/index.html):
   - Update DOM hierarchy for Scene 02, 03, 04, 07, and 08 to support the larger frames, telemetry HUDs, and rich collage panels.
   - Ensure semantic integrity and accessibility attributes.
3. [web/js/pages/landing.js](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/web/js/pages/landing.js):
   - Update timeline keyframe interpolations for continuous 3D camera transforms (`rotateX`, `rotateY`, `translateZ`).
   - Implement multi-axis kinetic typography sweeps for Scene 05.
   - Update 3D collage coordinate matrix across all 9 panels.
4. [scratch/record_presentation_video.js](file:///c:/Users/tanma/.gemini/antigravity-ide/scratch/ENVORA/scratch/record_presentation_video.js):
   - Verify 1080p 30 FPS recording against the reworked layout.

---

## 7. Visual Verification & Acceptance Gates

1. **Gate 1: Reference Composition Fidelity Audit**: Direct side-by-side comparison of all 10 captured scenes against the original reference video frames in `docs/assets/reference/storyboard/`.
2. **Gate 2: Viewport Occupancy Verification**: Confirmed active surface area $\ge 75\%$ on desktop ($1920\times 1080$).
3. **Gate 3: Photographic Dominance & Cropping**: Verified zero thumbnail-like squishing; all 5 approved photographs occupy substantial, uncluttered canvas area.
4. **Gate 4: Kinetic Typography Dynamism**: Confirmed multi-axis kinetic sweeps for OBSERVE, TRACE, PREDICT, ENVORA with razor-sharp settled vector text.
5. **Gate 5: Grand 3D Collage Immersion**: Confirmed dense 9-panel overlapping composition with edge bleed, continuous camera flight, and depth layering.
6. **Gate 6: Zero PM / Zero Backend / 5-Parameter Scope Preservation**: 100% adherence to inviolable project invariants.
7. **Gate 7: Automated Master Test Suites**: `test_landing_cinematic.js` and `verify_phase4.ps1` passing 100%.
8. **Gate 8: Loop Alignment**: 0ms opening hero and 20.32s looped hero perfectly aligned ($1180\times 620\text{px}$).
