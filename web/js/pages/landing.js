/**
 * ENVORA — Cinematic Landing Page Master Timeline Engine
 * Continuous Camera Motion & Keyframe Interpolator · 20.32s Deterministic State Machine
 * Established ENVORA Design System · Metric Integrity: 5 Locked Parameters · Sample Data Transparency
 */

(function () {
  'use strict';

  const TOTAL_DURATION_MS = 20320; // Exact 20.32s reference duration

  // Check accessibility preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene timing definitions [startMs, endMs, title]
  const SCENES = [
    { id: 'scene-00', start: 0, end: 1800, title: 'Understand the Environment' },
    { id: 'scene-01', start: 1800, end: 3200, title: 'Active Environmental Streams' },
    { id: 'scene-02', start: 3200, end: 4800, title: 'Transforms Ambient Signals into Campus Intelligence' },
    { id: 'scene-03', start: 4800, end: 6800, title: 'Atmospheric Conditions and Sensor Response' },
    { id: 'scene-04', start: 6800, end: 9200, title: 'Core Environmental Observation Capabilities' },
    { id: 'scene-05', start: 9200, end: 11200, title: 'Analytical Sequence: Observe, Trace, Predict' },
    { id: 'scene-06', start: 11200, end: 13600, title: 'Minimal Environmental Motifs' },
    { id: 'scene-07', start: 13600, end: 15600, title: 'Continuous Campus Environmental Observation' },
    { id: 'scene-08', start: 15600, end: 19400, title: 'Full System 3D Perspective Collage' },
    { id: 'scene-09', start: 19400, end: 20320, title: 'Seamless Return to Hero' }
  ];

  // DOM Elements
  const headerEl = document.getElementById('landing-header');
  const viewportEl = document.getElementById('cinematic-viewport');
  const cameraEl = document.getElementById('cinematic-camera');
  const playbackHud = document.getElementById('cinematic-playback-hud');
  const playPauseBtn = document.getElementById('ctrl-play-pause');
  const iconPause = playPauseBtn ? playPauseBtn.querySelector('.icon-pause') : null;
  const iconPlay = playPauseBtn ? playPauseBtn.querySelector('.icon-play') : null;
  const progressFill = document.getElementById('progress-fill');
  const progressTrack = document.getElementById('progress-track');
  const timecodeDisplay = document.getElementById('timecode-display');
  const a11yStatus = document.getElementById('cinematic-a11y-status');

  // Scene Elements cache
  const sceneElements = SCENES.map(function (s) {
    return {
      config: s,
      el: document.getElementById(s.id)
    };
  });

  // Scene 05 Kinetic Typography cache
  const kineticTrackerTag = document.getElementById('kinetic-tracker-tag');
  const slotObserve = document.getElementById('slot-observe');
  const slotTrace = document.getElementById('slot-trace');
  const slotPredict = document.getElementById('slot-predict');
  const slotEnvora = document.getElementById('slot-envora');
  const kineticSlots = [
    { el: slotObserve, start: 9200, end: 9700, label: '01 / MULTI-SENSOR OBSERVATION' },
    { el: slotTrace, start: 9700, end: 10200, label: '02 / DIURNAL BASELINES' },
    { el: slotPredict, start: 10200, end: 10700, label: '03 / TREND REGRESSION' },
    { el: slotEnvora, start: 10700, end: 11200, label: '04 / CAMPUS INTELLIGENCE' }
  ];

  // Scene 06 Animated Emblem cache
  const emblemHeroSvg = document.getElementById('emblem-hero-svg');
  const emblemTitle = document.getElementById('emblem-title');
  const emblemCategoryTag = document.getElementById('emblem-category-tag');
  const emblemSubtext = document.getElementById('emblem-subtext');
  const symbolThermal = document.getElementById('symbol-thermal');
  const symbolBarometric = document.getElementById('symbol-barometric');
  const symbolGas = document.getElementById('symbol-gas');
  const symbolAcoustic = document.getElementById('symbol-acoustic');
  const ringOuter = emblemHeroSvg ? emblemHeroSvg.querySelector('.emblem-ring-outer') : null;
  const ringInner = emblemHeroSvg ? emblemHeroSvg.querySelector('.emblem-ring-inner') : null;

  const EMBLEM_ITEMS = [
    {
      start: 11200, end: 11800,
      el: symbolThermal,
      title: 'THERMAL CONTOUR',
      tag: 'PARAMETER 01 OF 04',
      sub: 'Ambient Thermal Gradient Observation'
    },
    {
      start: 11800, end: 12400,
      el: symbolBarometric,
      title: 'BAROMETRIC WAVE',
      tag: 'PARAMETER 02 OF 04',
      sub: 'Atmospheric Isobaric Tendencies'
    },
    {
      start: 12400, end: 13000,
      el: symbolGas,
      title: 'GAS SENSOR RESPONSE',
      tag: 'PARAMETER 03 OF 04',
      sub: 'SnO2 Substrate Sensitivity Shifts'
    },
    {
      start: 13000, end: 13600,
      el: symbolAcoustic,
      title: 'ACOUSTIC WAVEFORM',
      tag: 'PARAMETER 04 OF 04',
      sub: 'Ambient Environmental Sound Envelope'
    }
  ];

  // Format milliseconds to MM:SS
  function formatTime(ms) {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  // Smooth cubic bezier easeInOut [0, 1] -> [0, 1]
  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Smooth easeOut
  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /* --------------------------------------------------------------------------
     Timeline Controller Class
     -------------------------------------------------------------------------- */
  class CinematicTimeline {
    constructor() {
      this.duration = TOTAL_DURATION_MS;
      this.startTime = null;
      this.pausedAt = null;
      this.accumulatedPause = 0;
      this.userPaused = false;
      this.visibilityPaused = false;
      this.currentSceneIndex = 0;
      this.rafId = null;
    }

    start(autoPlay = true) {
      if (prefersReducedMotion) {
        this.renderReducedMotion();
        return;
      }

      this.bindEvents();
      this.renderFrame(0);

      if (autoPlay) {
        this.startTime = performance.now();
        this.tick = this.tick.bind(this);
        this.rafId = requestAnimationFrame(this.tick);
      } else {
        this.userPaused = true;
      }
    }

    bindEvents() {
      const self = this;

      // Visibility handling: independent of user pause
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          self.visibilityPaused = true;
          if (!self.pausedAt) self.pausedAt = performance.now();
        } else {
          self.visibilityPaused = false;
          if (!self.userPaused && self.pausedAt) {
            self.accumulatedPause += (performance.now() - self.pausedAt);
            self.pausedAt = null;
            self.rafId = requestAnimationFrame(self.tick);
          }
        }
      });

      // Play/Pause button
      if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function () {
          self.toggleUserPause();
        });
      }

      // Progress bar scrub
      if (progressTrack) {
        progressTrack.addEventListener('click', function (e) {
          const rect = progressTrack.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          self.seekTo(ratio * self.duration);
        });
      }

      // Keyboard navigation
      window.addEventListener('keydown', function (e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        if (e.code === 'Space') {
          e.preventDefault();
          self.toggleUserPause();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          self.jumpScene(1);
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          self.jumpScene(-1);
        }
      });

      // Header navigation & secondary hero scene jumps
      const navLinks = document.querySelectorAll('.landing-nav-link[data-scene], [data-scene-jump]');
      navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          const rawIdx = link.getAttribute('data-scene') || link.getAttribute('data-scene-jump');
          const targetIndex = parseInt(rawIdx, 10);
          if (SCENES[targetIndex]) {
            self.seekTo(SCENES[targetIndex].start + 10);
          }
        });
      });
    }

    toggleUserPause() {
      this.userPaused = !this.userPaused;

      if (this.userPaused) {
        if (!this.pausedAt) this.pausedAt = performance.now();
        if (iconPause) iconPause.style.display = 'none';
        if (iconPlay) iconPlay.style.display = 'block';
        if (playPauseBtn) playPauseBtn.setAttribute('aria-label', 'Resume Presentation');
        if (playbackHud) playbackHud.classList.add('is-revealed');
      } else {
        if (iconPause) iconPause.style.display = 'block';
        if (iconPlay) iconPlay.style.display = 'none';
        if (playPauseBtn) playPauseBtn.setAttribute('aria-label', 'Pause Presentation');
        if (playbackHud) playbackHud.classList.remove('is-revealed');

        if (!this.visibilityPaused && this.pausedAt) {
          this.accumulatedPause += (performance.now() - this.pausedAt);
          this.pausedAt = null;
          this.rafId = requestAnimationFrame(this.tick);
        }
      }
    }

    seekTo(targetElapsedMs) {
      const now = performance.now();
      this.startTime = now - targetElapsedMs - this.accumulatedPause;
      this.renderFrame(targetElapsedMs);
    }

    jumpScene(direction) {
      let nextIndex = this.currentSceneIndex + direction;
      if (nextIndex >= SCENES.length) nextIndex = 0;
      if (nextIndex < 0) nextIndex = SCENES.length - 1;
      this.seekTo(SCENES[nextIndex].start + 10);
    }

    tick(now) {
      if (this.userPaused || this.visibilityPaused) {
        return; // Halted while paused
      }

      const elapsed = (now - this.startTime - this.accumulatedPause) % this.duration;
      this.renderFrame(elapsed);

      this.rafId = requestAnimationFrame(this.tick);
    }

    renderFrame(elapsedMs) {
      const progress = elapsedMs / this.duration;

      // Update HUD progress pill & timecode
      if (progressFill) {
        progressFill.style.width = (progress * 100).toFixed(2) + '%';
      }
      if (timecodeDisplay) {
        timecodeDisplay.textContent = formatTime(elapsedMs) + ' / 00:20';
      }

      // Persistent Navigation Layer remains visible and interactive across all 10 scenes & loop
      if (headerEl && headerEl.classList.contains('is-hidden')) {
        headerEl.classList.remove('is-hidden');
      }

      // Determine active scene
      let activeIndex = 0;
      for (let i = 0; i < SCENES.length; i++) {
        if (elapsedMs >= SCENES[i].start && elapsedMs < SCENES[i].end) {
          activeIndex = i;
          break;
        }
      }

      // Loop boundary identity (elapsedMs >= 20320 or 0)
      if (elapsedMs >= SCENES[SCENES.length - 1].end) {
        activeIndex = 0;
      }

      // Announce high-level scene change to screen readers
      if (activeIndex !== this.currentSceneIndex) {
        this.currentSceneIndex = activeIndex;
        if (a11yStatus) {
          a11yStatus.textContent = 'Now showing: ' + SCENES[activeIndex].title;
        }
      }

      // Overlapping Scene Transitions & Continuous Visual Presence
      // Incoming scenes become visible before outgoing scenes disappear.
      // Combined opacity is constant at 1.0 throughout all transition boundaries.
      // Crisp 320ms overlap window eliminates double-exposure text ghosting.
      const overlapMs = 320;

      for (let i = 0; i < sceneElements.length; i++) {
        const item = sceneElements[i];
        if (!item.el) continue;

        const sStart = item.config.start;
        const sEnd = item.config.end;
        const sceneSpan = sEnd - sStart;

        let opacity = 0;

        if (i === 0) {
          // Scene 00: Visible from start (0ms), remains 100% visible until 1800ms.
          // At 1800ms, Scene 01 begins its entrance as Scene 00 exits over overlapMs.
          // Fades in during loop boundary (>= 20320 - overlapMs).
          if (elapsedMs < sEnd) {
            opacity = 1.0;
          } else if (elapsedMs >= sEnd && elapsedMs < sEnd + overlapMs) {
            const exitP = (elapsedMs - sEnd) / overlapMs;
            opacity = 1.0 - easeInOut(exitP);
          } else if (elapsedMs >= 20320 - overlapMs) {
            const loopEnterP = (elapsedMs - (20320 - overlapMs)) / overlapMs;
            opacity = easeInOut(loopEnterP);
          }
        } else if (i === 1) {
          // Scene 01: Begins ONLY at exactly 1800ms (sStart), entering over overlapMs.
          const visEnterStart = sStart; // 1800ms strictly
          const visExitStart = sEnd - overlapMs;

          if (elapsedMs >= visEnterStart && elapsedMs < visEnterStart + overlapMs) {
            const enterP = (elapsedMs - visEnterStart) / overlapMs;
            opacity = easeInOut(enterP);
          } else if (elapsedMs >= visEnterStart + overlapMs && elapsedMs < visExitStart) {
            opacity = 1.0;
          } else if (elapsedMs >= visExitStart && elapsedMs < sEnd) {
            const exitP = (elapsedMs - visExitStart) / overlapMs;
            opacity = 1.0 - easeInOut(exitP);
          }
        } else {
          // Scene i >= 2: Standard overlapping entrance and exit
          const visEnterStart = sStart - overlapMs;
          const visExitStart = sEnd - overlapMs;

          if (elapsedMs >= visEnterStart && elapsedMs < sStart) {
            const enterP = (elapsedMs - visEnterStart) / overlapMs;
            opacity = easeInOut(enterP);
          } else if (elapsedMs >= sStart && elapsedMs < visExitStart) {
            opacity = 1.0;
          } else if (elapsedMs >= visExitStart && elapsedMs < sEnd) {
            const exitP = (elapsedMs - visExitStart) / overlapMs;
            opacity = 1.0 - easeInOut(exitP);
          }
        }

        if (opacity > 0.005) {
          item.el.classList.add('is-active');
          item.el.style.opacity = opacity.toFixed(3);
          item.el.style.visibility = 'visible';
          item.el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
          item.el.style.zIndex = (i === 0 ? 10 : i + 1).toString();

          // Continuous progress calculation
          let p = (elapsedMs - sStart) / sceneSpan;
          if (i === 0 && elapsedMs >= 20320 - overlapMs) {
            p = 0;
          } else {
            p = Math.max(0, Math.min(1, p));
          }

          // Apply Continuous Dynamic Motion Choreography
          this.applyContinuousMotion(i, p * sceneSpan, sceneSpan, elapsedMs);
        } else {
          if (item.el.classList.contains('is-active')) {
            item.el.classList.remove('is-active');
          }
          item.el.style.opacity = '0';
          item.el.style.visibility = 'hidden';
          item.el.style.pointerEvents = 'none';
          item.el.style.zIndex = '0';
        }
      }
    }

    applyContinuousMotion(sceneIdx, sceneElapsed, sceneSpan, totalElapsed) {
      const p = sceneElapsed / sceneSpan;

      switch (sceneIdx) {
        case 0: // Scene 00: Opening Hero — camera level, frame subtle floating breathing
          {
            const frameHero = document.querySelector('.frame-hero');
            if (frameHero) {
              const floatY = Math.sin(p * Math.PI * 2) * 2.5;
              const scale = 1.0 + Math.sin(p * Math.PI) * 0.01;
              frameHero.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
            }
            if (cameraEl) {
              cameraEl.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
            }
          }
          break;

        case 1: // Scene 01: Device Focus — camera pushes in, frame expands, drawer glides out
          {
            const focusedContainer = document.querySelector('.focused-media-container');
            const drawer = document.querySelector('.media-context-drawer');
            if (focusedContainer) {
              const scale = 1.0 + easeOut(p) * 0.12;
              focusedContainer.style.transform = `scale(${scale.toFixed(3)})`;
            }
            if (drawer) {
              // Smooth early drawer dismissal during exit transition to eliminate text ghosting
              if (totalElapsed >= 2850) {
                const exitP = Math.min(1, (totalElapsed - 2850) / 180);
                drawer.style.opacity = Math.max(0, 1 - exitP).toFixed(3);
                drawer.style.transform = `translate3d(${(exitP * 50).toFixed(1)}px, 0, 0)`;
              } else {
                drawer.style.opacity = '1';
                const drawerX = (1 - easeOut(Math.min(1, p * 1.6))) * 50;
                drawer.style.transform = `translate3d(${drawerX.toFixed(1)}px, 0, 0)`;
              }
            }
            if (cameraEl) {
              const camZ = easeOut(p) * 30;
              cameraEl.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(${camZ.toFixed(1)}px)`;
            }
          }
          break;

        case 2: // Scene 02: Editorial Feature — frame glides to lower-left with 3D tilt, text sweeps in
          {
            const editDevice = document.querySelector('.editorial-quad-device');
            const editHeader = document.querySelector('.editorial-quad-header');
            const editIntro = document.querySelector('.editorial-quad-intro');
            const editFeature = document.querySelector('.editorial-quad-feature');

            if (editDevice) {
              const rotY = easeInOut(Math.min(1, p * 1.4)) * 6;
              const transX = (1 - easeOut(p)) * 40;
              editDevice.style.transform = `perspective(1000px) rotateY(${rotY.toFixed(2)}deg) translate3d(${(-transX).toFixed(1)}px, 0, 0)`;
            }
            // Stagger text entrance to after outgoing Scene 01 clears, preventing crossfade ghosting
            const textOpacity = totalElapsed < 3120 ? 0 : Math.min(1, (totalElapsed - 3120) / 280);
            if (editHeader) {
              const headY = (1 - easeOut(Math.min(1, p * 1.5))) * -24;
              editHeader.style.transform = `translate3d(0, ${headY.toFixed(1)}px, 0)`;
              editHeader.style.opacity = textOpacity.toFixed(3);
            }
            if (editIntro) {
              const introX = (1 - easeOut(Math.min(1, p * 1.5))) * 30;
              editIntro.style.transform = `translate3d(${introX.toFixed(1)}px, 0, 0)`;
              editIntro.style.opacity = textOpacity.toFixed(3);
            }
            if (editFeature) {
              const featY = (1 - easeOut(Math.min(1, p * 1.8))) * 35;
              editFeature.style.transform = `translate3d(0, ${featY.toFixed(1)}px, 0)`;
              editFeature.style.opacity = textOpacity.toFixed(3);
            }
            if (cameraEl) {
              cameraEl.style.transform = `perspective(1200px) rotateX(1deg) rotateY(-1deg) translateZ(10px)`;
            }
          }
          break;

        case 3: // Scene 03: Dual Panels — vertical gliding counter-movement
          {
            const panelLeft = document.querySelector('.panel-left');
            const panelRight = document.querySelector('.panel-right');
            if (panelLeft && panelRight) {
              const shiftY = (1 - easeOut(Math.min(1, p * 1.5))) * 40;
              panelLeft.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
              panelRight.style.transform = `translate3d(0, ${(-shiftY).toFixed(1)}px, 0)`;
            }
            if (cameraEl) {
              const rotX = Math.sin(p * Math.PI) * 2;
              cameraEl.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(0deg) translateZ(0px)`;
            }
          }
          break;

        case 4: // Scene 04: Asymmetrical Signals Gallery — subtle cascading entrance
          {
            const cards = document.querySelectorAll('.stagger-card');
            const isStacked = window.innerWidth <= 1024;
            cards.forEach(function (card, idx) {
              const cardDelay = idx * 0.08;
              const cardP = Math.max(0, Math.min(1, (p - cardDelay) * 1.6));
              const cardY = (1 - easeOut(cardP)) * (isStacked ? 16 : 30);
              const baseOffsets = isStacked ? [0, 0, 0, 0] : [-8, 12, -4, 8];
              const baseY = baseOffsets[idx] || 0;
              card.style.transform = `translate3d(0, ${(baseY + cardY).toFixed(1)}px, 0)`;
            });
            if (cameraEl) {
              const camY = (1 - easeOut(p)) * 20;
              cameraEl.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, ${camY.toFixed(1)}px, 0)`;
            }
          }
          break;

        case 5: // Scene 05: Kinetic Typography — dramatic scale, directional movement, and motion blur
          {
            const absoluteElapsed = 9200 + sceneElapsed;

            kineticSlots.forEach(function (slot, idx) {
              if (!slot.el) return;
              const inner = slot.el.querySelector('.kinetic-word-inner');
              const sub = slot.el.querySelector('.kinetic-sub-line');

              if (absoluteElapsed >= slot.start && absoluteElapsed < slot.end) {
                const wordElapsed = absoluteElapsed - slot.start;
                const wordSpan = slot.end - slot.start;
                const wp = wordElapsed / wordSpan;

                slot.el.style.opacity = '1';
                slot.el.style.pointerEvents = 'auto';

                if (kineticTrackerTag && kineticTrackerTag.textContent !== slot.label) {
                  kineticTrackerTag.textContent = slot.label;
                }

                if (idx === 0) { // OBSERVE: Sweeps horizontally from left, settles sharp, lifts on exit
                  let transX = 0;
                  let transY = 0;
                  let blur = 0;

                  if (wp < 0.18) { // Crisp entrance sweep
                    const enterP = wp / 0.18;
                    transX = (1 - easeOut(enterP)) * -80;
                    blur = (1 - enterP) * 3.5;
                  } else if (wp > 0.82) { // Crisp exit lift
                    const exitP = (wp - 0.82) / 0.18;
                    transY = exitP * -36;
                    blur = exitP * 3;
                  }

                  if (inner) {
                    if (wp >= 0.18 && wp <= 0.82) {
                      inner.style.transform = 'none';
                      inner.style.letterSpacing = '0.03em';
                      inner.style.filter = 'none';
                    } else {
                      inner.style.transform = `translate3d(${transX.toFixed(1)}px, ${transY.toFixed(1)}px, 0)`;
                      inner.style.letterSpacing = '0.03em';
                      inner.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';
                    }
                  }
                  if (sub) {
                    sub.style.opacity = (Math.min(1, wp * 3.2)).toFixed(2);
                  }
                } else if (idx === 1) { // TRACE: Cascades vertically from top, settles sharp, glides right on exit
                  let transX = 0;
                  let transY = 0;
                  let blur = 0;

                  if (wp < 0.18) {
                    const enterP = wp / 0.18;
                    transY = (1 - easeOut(enterP)) * -64;
                    blur = (1 - enterP) * 3.5;
                  } else if (wp > 0.82) {
                    const exitP = (wp - 0.82) / 0.18;
                    transX = exitP * 64;
                    blur = exitP * 3;
                  }

                  if (inner) {
                    if (wp >= 0.18 && wp <= 0.82) {
                      inner.style.transform = 'none';
                      inner.style.letterSpacing = '0.03em';
                      inner.style.filter = 'none';
                    } else {
                      inner.style.transform = `translate3d(${transX.toFixed(1)}px, ${transY.toFixed(1)}px, 0)`;
                      inner.style.letterSpacing = '0.03em';
                      inner.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';
                    }
                  }
                  if (sub) {
                    sub.style.opacity = (Math.min(1, wp * 3.2)).toFixed(2);
                  }
                } else if (idx === 2) { // PREDICT: Zooms in from depth, settles sharp, eases back on exit
                  let scale = 1.0;
                  let blur = 0;

                  if (wp < 0.18) {
                    const enterP = wp / 0.18;
                    scale = 0.86 + easeOut(enterP) * 0.14;
                    blur = (1 - enterP) * 3.2;
                  } else if (wp > 0.82) {
                    const exitP = (wp - 0.82) / 0.18;
                    scale = 1.0 - exitP * 0.08;
                    blur = exitP * 2.8;
                  }

                  if (inner) {
                    if (wp >= 0.18 && wp <= 0.82) {
                      inner.style.transform = 'none';
                      inner.style.letterSpacing = '0.03em';
                      inner.style.filter = 'none';
                    } else {
                      inner.style.transform = `scale(${scale.toFixed(3)})`;
                      inner.style.letterSpacing = '0.03em';
                      inner.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';
                    }
                  }
                  if (sub) {
                    sub.style.opacity = (Math.min(1, wp * 3.2)).toFixed(2);
                  }
                } else if (idx === 3) { // ENVORA: Majestic center expansion, crisp hold
                  let scale = 1.0;
                  let blur = 0;

                  if (wp < 0.18) {
                    const enterP = wp / 0.18;
                    scale = 0.90 + easeOut(enterP) * 0.10;
                    blur = (1 - enterP) * 3;
                  }

                  if (inner) {
                    if (wp >= 0.18) {
                      inner.style.transform = 'none';
                      inner.style.letterSpacing = '0.05em';
                      inner.style.filter = 'none';
                    } else {
                      inner.style.transform = `scale(${scale.toFixed(3)})`;
                      inner.style.letterSpacing = '0.05em';
                      inner.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';
                    }
                  }
                  if (sub) {
                    sub.style.opacity = (Math.min(1, wp * 2.6)).toFixed(2);
                  }
                }
              } else {
                slot.el.style.opacity = '0';
                slot.el.style.pointerEvents = 'none';
              }
            });

            if (cameraEl) {
              const camZ = Math.sin(p * Math.PI) * 40;
              const camRotZ = (p - 0.5) * 1.5;
              cameraEl.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) rotateZ(${camRotZ.toFixed(2)}deg) translateZ(${camZ.toFixed(1)}px)`;
            }
          }
          break;

        case 6: // Scene 06: Minimal Animated Icon Sequence — distinct symbols with morphing & rotation
          {
            const absoluteElapsed = 11200 + sceneElapsed;

            EMBLEM_ITEMS.forEach(function (item) {
              if (absoluteElapsed >= item.start && absoluteElapsed < item.end) {
                if (item.el && !item.el.classList.contains('is-active')) {
                  item.el.classList.add('is-active');
                }
                if (emblemTitle && emblemTitle.textContent !== item.title) {
                  emblemTitle.textContent = item.title;
                }
                if (emblemCategoryTag && emblemCategoryTag.textContent !== item.tag) {
                  emblemCategoryTag.textContent = item.tag;
                }
                if (emblemSubtext && emblemSubtext.textContent !== item.sub) {
                  emblemSubtext.textContent = item.sub;
                }
              } else {
                if (item.el && item.el.classList.contains('is-active')) {
                  item.el.classList.remove('is-active');
                }
              }
            });

            // Continuous Outer & Inner Framing Ring Rotation
            if (ringOuter) {
              const rotOuter = (p * 70).toFixed(1);
              ringOuter.setAttribute('transform', `rotate(${rotOuter})`);
            }
            if (ringInner) {
              const rotInner = (-p * 90).toFixed(1);
              ringInner.setAttribute('transform', `rotate(${rotInner})`);
            }

            if (emblemHeroSvg) {
              const pulseScale = 0.96 + Math.sin(p * Math.PI * 4) * 0.06;
              emblemHeroSvg.style.transform = `scale(${pulseScale.toFixed(3)})`;
            }

            if (cameraEl) {
              const camZ = Math.sin(p * Math.PI) * 15;
              cameraEl.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(${camZ.toFixed(1)}px)`;
            }
          }
          break;

        case 7: // Scene 07: Wide Feature Presentation — continuous forward camera push & track
          {
            const wfCard = document.querySelector('.wide-feature-card');
            if (wfCard) {
              const wfScale = 0.94 + p * 0.08;
              const wfY = (1 - easeOut(Math.min(1, p * 1.5))) * 30 - p * 12;
              const wfX = (p - 0.5) * -15;
              wfCard.style.transform = `translate3d(${wfX.toFixed(1)}px, ${wfY.toFixed(1)}px, 0) scale(${wfScale.toFixed(3)})`;
            }
            if (cameraEl) {
              const camZ = p * 40;
              const rotX = 2 - p * 3;
              const rotY = -2 + p * 3;
              cameraEl.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(${camZ.toFixed(1)}px)`;
            }
          }
          break;

        case 8: // Scene 08: Multi-Screen Perspective Collage — balanced 3-plane spatial orbit with full legibility
          {
            const stage3d = document.getElementById('collage-3d-stage');
            const vw = window.innerWidth;
            const stageScale = vw >= 1840 ? 1 : Math.max(0.20, Math.min(0.95, (vw - 24) / 1780));
            const isMobileCollage = vw <= 640;
            if (stage3d) {
              if (isMobileCollage) {
                stage3d.style.transform = 'none';
              } else {
                const stageRotX = (4.5 - p * 3.5).toFixed(2);
                const stageRotY = (-6.5 + p * 11).toFixed(2);
                stage3d.style.transform = `rotateX(${stageRotX}deg) rotateY(${stageRotY}deg) scale(${stageScale.toFixed(3)})`;
              }
            }

            // Controlled 3D camera orbit keeping all 9 panels recognizable & unclipped
            if (cameraEl) {
              if (isMobileCollage) {
                cameraEl.style.transform = 'none';
              } else {
                const camRotX = (7 - p * 5).toFixed(2);
                const camRotY = (-8 + p * 14).toFixed(2);
                const camTransZ = (-115 + p * 75).toFixed(1);
                const camTransX = (-18 + p * 36).toFixed(1);
                const camTransY = (8 - p * 14).toFixed(1);
                cameraEl.style.transform = `perspective(1400px) rotateX(${camRotX}deg) rotateY(${camRotY}deg) translate3d(${camTransX}px, ${camTransY}px, ${camTransZ}px)`;
              }
            }

            // Layer-Specific 3D Parallax across Back / Mid / Fore planes
            const COLLAGE_PANELS_CONFIG = {
              'panel-editorial-lead': { baseZ: -145, baseRotX: 3, baseRotY: -1, baseRotZ: 0, driftX: -8, driftY: 6, driftZ: 18 },
              'panel-app-historical': { baseZ: -130, baseRotX: 2, baseRotY: 5, baseRotZ: -1.5, driftX: 12, driftY: 8, driftZ: 20 },
              'panel-app-reports': { baseZ: -110, baseRotX: 2, baseRotY: -5, baseRotZ: 1.5, driftX: -12, driftY: 10, driftZ: 18 },
              'panel-app-node': { baseZ: 20, baseRotX: -1.5, baseRotY: -4, baseRotZ: -0.8, driftX: -16, driftY: -8, driftZ: 22 },
              'panel-editorial-specs': { baseZ: 65, baseRotX: -2, baseRotY: 1, baseRotZ: 0, driftX: 8, driftY: -10, driftZ: 20 },
              'panel-app-alerts': { baseZ: 35, baseRotX: 1.5, baseRotY: -3, baseRotZ: 0.8, driftX: 6, driftY: -6, driftZ: 26, rotZRate: -1.0 },
              'panel-app-live': { baseZ: 95, baseRotX: -3, baseRotY: 5, baseRotZ: 1.0, driftX: 16, driftY: -14, driftZ: 28, rotZRate: 0.8 },
              'panel-app-dashboard': { baseZ: 50, baseRotX: -2, baseRotY: 4, baseRotZ: 0, driftX: 14, driftY: -10, driftZ: 32, rotZRate: 0.6 },
              'panel-app-prediction': { baseZ: 140, baseRotX: -3, baseRotY: -5, baseRotZ: -1.2, driftX: -20, driftY: -16, driftZ: 36, rotZRate: 1.2 }
            };

            for (const [pClass, cfg] of Object.entries(COLLAGE_PANELS_CONFIG)) {
              const panel = document.querySelector('.' + pClass);
              if (!panel) continue;
              if (isMobileCollage) {
                panel.style.transform = 'none';
                continue;
              }
              const curX = cfg.driftX * p;
              const curY = cfg.driftY * p;
              const curZ = cfg.baseZ + cfg.driftZ * p;
              const rotX = cfg.baseRotX;
              const rotY = cfg.baseRotY;
              const rotZ = cfg.baseRotZ + (cfg.rotZRate ? cfg.rotZRate * p : 0);
              panel.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, ${curZ.toFixed(1)}px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg)`;
            }
          }
          break;

        case 9: // Scene 09: Seamless Return to Hero — continuous forward glide
          {
            const frameReturn = document.querySelector('.frame-return');
            if (frameReturn) {
              const scale = 0.92 + easeInOut(p) * 0.08;
              frameReturn.style.transform = `scale(${scale.toFixed(3)})`;
            }
            if (cameraEl) {
              const rotX = (1 - easeInOut(p)) * 8;
              const rotY = (1 - easeInOut(p)) * -5;
              const transZ = (1 - easeInOut(p)) * 35;
              cameraEl.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(${transZ.toFixed(1)}px)`;
            }
          }
          break;
      }
    }

    renderReducedMotion() {
      sceneElements.forEach(function (item) {
        if (item.el) {
          item.el.classList.add('is-active');
          item.el.style.opacity = '1';
          item.el.style.pointerEvents = 'auto';
        }
      });
      if (headerEl) {
        headerEl.classList.remove('is-hidden');
      }
      if (a11yStatus) {
        a11yStatus.textContent = 'ENVORA Environmental Intelligence System — Accessible Presentation Mode.';
      }
    }
  }

  // Initialize on DOM ready
  function initTimeline() {
    const urlParams = new URLSearchParams(window.location.search);
    const isCapture = urlParams.has('capture') || window.__CAPTURE_MODE === true;
    const isDebug = urlParams.has('debug') || urlParams.has('dev') || window.__ENVORA_DEBUG === true;
    if (isDebug) {
      document.body.classList.add('envora-debug');
    }
    const timeline = new CinematicTimeline();
    window.__cinematicTimeline = timeline;
    timeline.start(!isCapture);
    if (isCapture) {
      console.log('[ENVORA] Dedicated deterministic capture mode active. Automatic timeline advancement paused at 0ms.');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTimeline);
  } else {
    initTimeline();
  }

})();
