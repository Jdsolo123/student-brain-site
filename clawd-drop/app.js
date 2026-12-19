/* ==========================================================================
   Student AI Second Brain — Helio & Co–Inspired Clawd Scroll-Drop Engine
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==================== 1. LENIS SMOOTH SCROLL ====================
  let lenis = null;
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      autoRaf: false
    });
  }

  function getScrollY() {
    return lenis ? lenis.animatedScroll : window.scrollY;
  }

  document.querySelectorAll('a[href^="#sec-"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // ==================== 2. CHECKOUT MODAL ====================
  const modal = document.getElementById('checkout-modal');
  const modalClose = document.getElementById('checkout-close');
  function openModal(e) {
    if (e) e.preventDefault();
    if (!modal) return;
    modal.hidden = false;
    if (lenis) lenis.stop();
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (lenis) lenis.start();
  }
  document.querySelectorAll('[data-open-checkout]').forEach((el) => {
    el.addEventListener('click', openModal);
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // ==================== 3. HERO LIQUID-WIPE SHADER ====================
  const heroCanvas = document.getElementById('hero-canvas');
  const HERO_STATES = {
    A: {
      bg: '#14120b',
      word: 'SECOND BRAIN',
      wordColor: [230 / 255, 194 / 255, 84 / 255],
      badgeBg: '#606485',
      badgeText: '#eeede8'
    },
    B: {
      bg: '#e6c254',
      word: 'AUTOPILOT',
      wordColor: [20 / 255, 18 / 255, 11 / 255],
      badgeBg: '#14120b',
      badgeText: '#e6c254'
    }
  };

  let stateA = 'A';
  let stateB = 'A';
  let wipeActive = false;
  let wipeStart = 0;
  const WIPE_DURATION = 1350;
  const AUTO_SWITCH_MS = 4000;
  let lastSwitchDone = performance.now();
  let clawdWipeOffsetX = 0;
  let wipeTimers = [];
  let wordBaseUv = 0.42;
  let wordCapUv = 0.28;

  const gl = heroCanvas ? (heroCanvas.getContext('webgl', { alpha: false, antialias: true }) || heroCanvas.getContext('experimental-webgl')) : null;
  let glProg = null;
  let glUniforms = {};
  let glTex = {};

  function buildOffscreenLayers(stateKey, w, h) {
    const st = HERO_STATES[stateKey];
    const isMob = w <= 820;

    const cBase = document.createElement('canvas');
    cBase.width = w;
    cBase.height = h;
    const gBase = cBase.getContext('2d');
    gBase.fillStyle = st.bg;
    gBase.fillRect(0, 0, w, h);
    const rad = gBase.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.48, Math.max(w, h) * 0.65);
    if (stateKey === 'A') {
      rad.addColorStop(0, 'rgba(230, 194, 84, 0.09)');
      rad.addColorStop(1, 'rgba(20, 18, 11, 0)');
    } else {
      rad.addColorStop(0, 'rgba(255, 245, 200, 0.22)');
      rad.addColorStop(1, 'rgba(230, 194, 84, 0)');
    }
    gBase.fillStyle = rad;
    gBase.fillRect(0, 0, w, h);

    const cWord = document.createElement('canvas');
    cWord.width = w;
    cWord.height = h;
    const gWord = cWord.getContext('2d');
    const maxW = isMob ? w * 0.9 : Math.min(w * 0.9, 1320);
    let fontSize = isMob ? 120 : 280;
    gWord.font = '400 ' + fontSize + 'px Anton, Impact, sans-serif';
    const measured = gWord.measureText(st.word).width;
    if (measured > 0) {
      fontSize = Math.floor(fontSize * (maxW / measured));
    }
    fontSize = Math.min(fontSize, isMob ? 128 : 295);
    gWord.font = '400 ' + fontSize + 'px Anton, Impact, sans-serif';
    gWord.textAlign = 'center';
    gWord.textBaseline = 'middle';
    gWord.fillStyle = '#ffffff';
    const cy = h * 0.49;
    gWord.fillText(st.word, w * 0.5, cy);

    wordCapUv = Math.max(0.12, (fontSize * 0.75) / h);
    wordBaseUv = 1.0 - (cy + fontSize * 0.36) / h;

    const cOver = document.createElement('canvas');
    cOver.width = w;
    cOver.height = h;
    const gOver = cOver.getContext('2d');
    const bx = isMob ? w - 68 : w - 165;
    const by = isMob ? 118 : 168;
    const br = isMob ? 42 : 60;
    const spikes = 16;
    gOver.save();
    gOver.translate(bx, by);
    gOver.rotate(-0.14);
    gOver.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? br : br * 0.84;
      const a = (i / (spikes * 2)) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) gOver.moveTo(x, y);
      else gOver.lineTo(x, y);
    }
    gOver.closePath();
    gOver.fillStyle = st.badgeBg;
    gOver.fill();
    gOver.fillStyle = st.badgeText;
    gOver.textAlign = 'center';
    gOver.textBaseline = 'middle';
    gOver.font = '400 ' + (isMob ? 21 : 28) + 'px Anton, Impact, sans-serif';
    gOver.fillText('$29', 0, isMob ? -8 : -11);
    gOver.font = '700 ' + (isMob ? 10 : 12) + 'px "Archivo Narrow", sans-serif';
    gOver.fillText('ONE-TIME', 0, isMob ? 12 : 16);
    gOver.restore();

    return { cBase, cWord, cOver };
  }

  function createGlTex(sourceCanvas) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
    return tex;
  }

  function initWebGL() {
    if (!gl) return;
    const vsSrc = [
      'attribute vec2 aPos;',
      'varying vec2 vUv;',
      'void main() {',
      '  vUv = aPos * 0.5 + 0.5;',
      '  gl_Position = vec4(aPos, 0.0, 1.0);',
      '}'
    ].join('\n');

    const fsSrc = [
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform sampler2D uTA;',
      'uniform sampler2D uTB;',
      'uniform sampler2D uWA;',
      'uniform sampler2D uWB;',
      'uniform sampler2D uOA;',
      'uniform sampler2D uOB;',
      'uniform vec3 uCwA;',
      'uniform vec3 uCwB;',
      'uniform float uPw;',
      'uniform float uWordBase;',
      'uniform float uWordCap;',
      'void main() {',
      '  vec2 uv = vUv;',
      '  float pw = uPw;',
      '  float wave = 0.045 * sin(uv.y * 7.0 + pw * 6.2831853) + 0.025 * sin(uv.y * 15.0 - pw * 9.0);',
      '  float edge = mix(1.12, -0.12, pw) + wave * smoothstep(0.0, 0.15, pw) * smoothstep(1.0, 0.85, pw);',
      '  float onNew = step(edge, uv.x);',
      '  float near = exp(-pow((uv.x - edge) / 0.16, 2.0));',
      '  float s = sin((uv.y - uWordBase) / max(uWordCap, 0.05) * 6.2831853 + 1.2);',
      '  float bend = 0.07 * near * s * smoothstep(0.0, 0.12, pw) * smoothstep(1.0, 0.88, pw);',
      '  vec2 uvOld = uv + vec2(pw * 0.30 + bend, 0.0);',
      '  vec2 uvNew = uv + vec2(-(1.0 - pw) * 0.22 + bend, 0.0);',
      '  float maskOld = (uvOld.x >= 0.0 && uvOld.x <= 1.0) ? texture2D(uWA, uvOld).a : 0.0;',
      '  float maskNew = (uvNew.x >= 0.0 && uvNew.x <= 1.0) ? texture2D(uWB, uvNew).a : 0.0;',
      '  vec3 baseA = texture2D(uTA, uv).rgb;',
      '  vec3 baseB = texture2D(uTB, uv).rgb;',
      '  vec3 col = mix(baseA, baseB, onNew);',
      '  col = mix(col, uCwA, maskOld * (1.0 - onNew));',
      '  col = mix(col, uCwB, maskNew * onNew);',
      '  vec4 overA = texture2D(uOA, uv);',
      '  vec4 overB = texture2D(uOB, uv);',
      '  vec4 over = mix(overA, overB, onNew);',
      '  col = mix(col, over.rgb, over.a);',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n');

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }

    glProg = gl.createProgram();
    gl.attachShader(glProg, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(glProg, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(glProg);
    gl.useProgram(glProg);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(glProg, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    ['uTA', 'uTB', 'uWA', 'uWB', 'uOA', 'uOB', 'uCwA', 'uCwB', 'uPw', 'uWordBase', 'uWordCap'].forEach((n) => {
      glUniforms[n] = gl.getUniformLocation(glProg, n);
    });
  }

  let cachedLayers = { A: null, B: null };

  function bindHeroPair() {
    if (!gl || !glProg || !cachedLayers.A) return;
    ['tA', 'tB', 'wA', 'wB', 'oA', 'oB'].forEach((k) => {
      if (glTex[k]) gl.deleteTexture(glTex[k]);
    });
    const la = cachedLayers[stateA];
    const lb = cachedLayers[stateB];
    glTex.tA = createGlTex(la.cBase);
    glTex.tB = createGlTex(lb.cBase);
    glTex.wA = createGlTex(la.cWord);
    glTex.wB = createGlTex(lb.cWord);
    glTex.oA = createGlTex(la.cOver);
    glTex.oB = createGlTex(lb.cOver);
  }

  function rebuildHeroTextures() {
    if (!heroCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(heroCanvas.clientWidth * dpr));
    const h = Math.max(320, Math.floor(heroCanvas.clientHeight * dpr));
    heroCanvas.width = w;
    heroCanvas.height = h;

    cachedLayers.A = buildOffscreenLayers('A', w, h);
    cachedLayers.B = buildOffscreenLayers('B', w, h);

    if (gl && glProg) {
      gl.viewport(0, 0, w, h);
      bindHeroPair();
    }
  }

  function drawHero(pw) {
    if (!heroCanvas) return;
    if (gl && glProg && glTex.tA) {
      gl.useProgram(glProg);
      const units = [
        ['uTA', glTex.tA],
        ['uTB', glTex.tB],
        ['uWA', glTex.wA],
        ['uWB', glTex.wB],
        ['uOA', glTex.oA],
        ['uOB', glTex.oB]
      ];
      units.forEach(([uName, tex], idx) => {
        gl.activeTexture(gl.TEXTURE0 + idx);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(glUniforms[uName], idx);
      });
      gl.uniform3fv(glUniforms.uCwA, HERO_STATES[stateA].wordColor);
      gl.uniform3fv(glUniforms.uCwB, HERO_STATES[stateB].wordColor);
      gl.uniform1f(glUniforms.uPw, pw);
      gl.uniform1f(glUniforms.uWordBase, wordBaseUv);
      gl.uniform1f(glUniforms.uWordCap, wordCapUv);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (cachedLayers[stateA]) {
      const ctx = heroCanvas.getContext('2d');
      if (!ctx) return;
      const layer = cachedLayers[pw > 0.5 ? stateB : stateA];
      ctx.drawImage(layer.cBase, 0, 0);
      ctx.drawImage(layer.cWord, 0, 0);
      ctx.drawImage(layer.cOver, 0, 0);
    }
  }

  function scheduleDomWipe(targetState) {
    wipeTimers.forEach((id) => clearTimeout(id));
    wipeTimers = [];
    const vw = window.innerWidth || 1440;
    const isB = targetState === 'B';
    document.body.dataset.heroState = targetState;
    document.querySelectorAll('.wipe-item').forEach((el) => {
      const rect = el.getBoundingClientRect();
      const cx = (rect.left + rect.right) * 0.5;
      const normX = Math.max(0, Math.min(1, cx / vw));
      const frac = Math.max(0, Math.min(1, (1.12 - normX) / 1.24));
      const delay = Math.round(frac * WIPE_DURATION * 0.78);
      const id = setTimeout(() => {
        el.classList.toggle('is-state-b', isB);
      }, delay);
      wipeTimers.push(id);
    });
  }

  function triggerHeroWipe(instant) {
    const next = stateA === 'A' ? 'B' : 'A';
    if (instant) {
      stateA = next;
      stateB = next;
      wipeActive = false;
      clawdWipeOffsetX = 0;
      lastSwitchDone = performance.now();
      bindHeroPair();
      document.body.dataset.heroState = next;
      document.querySelectorAll('.wipe-item').forEach((el) => {
        el.classList.toggle('is-state-b', next === 'B');
      });
      drawHero(0);
      return;
    }
    if (wipeActive) return;
    stateB = next;
    bindHeroPair();
    wipeActive = true;
    wipeStart = performance.now();
    scheduleDomWipe(next);
  }

  window.__triggerHeroWipe = (instant) => triggerHeroWipe(Boolean(instant));

  const heroWordTrigger = document.getElementById('hero-word-trigger');
  if (heroWordTrigger) {
    heroWordTrigger.addEventListener('click', () => triggerHeroWipe(false));
  }

  // ==================== 4. OFFICIAL 2D GROKIDLE ANIMATION ====================
  const grokMarkEl = document.getElementById('grok-mark');
  let grokFrames = null;
  let grokPeriod = 36215;
  let lastGrokIdx = -1;

  fetch('assets/grok-idle.json')
    .then((r) => r.json())
    .then((data) => {
      if (data && Array.isArray(data.frames) && data.frames.length) {
        grokFrames = data.frames;
        grokPeriod = data.periodMs || 36215;
        if (grokMarkEl) grokMarkEl.innerHTML = grokFrames[0][1];
      }
    })
    .catch(() => {});

  function updateGrokIdle(now) {
    if (!grokFrames || !grokMarkEl || prefersReducedMotion) return;
    const t = now % grokPeriod;
    let lo = 0;
    let hi = grokFrames.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (grokFrames[mid][0] <= t) lo = mid;
      else hi = mid - 1;
    }
    if (lo !== lastGrokIdx) {
      lastGrokIdx = lo;
      grokMarkEl.innerHTML = grokFrames[lo][1];
    }
  }

  // ==================== 5. SCROLL-DRIVEN CLAWD + PARALLAX + FRONT LAYER ====================
  const clawdRig = document.getElementById('clawd-rig');
  const clawdShadow = document.getElementById('clawd-shadow');
  const clawdPoseTag = document.getElementById('clawd-pose-tag');
  const clawdPoses = Array.from(document.querySelectorAll('.clawd-pose'));
  const landingSlot = document.getElementById('clawd-landing-slot');
  const floatCards = Array.from(document.querySelectorAll('.float-card'));
  const frontSlots = Array.from(document.querySelectorAll('.front-slot'));
  const sections = Array.from(document.querySelectorAll('.sec'));

  const POSE_LABELS = ['READY TO RUN', 'DRAFTING & SYNCING', 'ORGANIZING NOTION', 'SQUAD READY'];
  let activePoseIdx = 0;

  function setClawdPose(idx) {
    if (idx === activePoseIdx) return;
    activePoseIdx = idx;
    clawdPoses.forEach((img, i) => img.classList.toggle('is-active', i === idx));
    if (clawdPoseTag) clawdPoseTag.textContent = POSE_LABELS[idx] || '';
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function updateScene(now) {
    const scrollY = getScrollY();
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const isMob = vw <= 820;

    let pw = 0;
    if (wipeActive) {
      const elapsed = now - wipeStart;
      const t = Math.min(1, elapsed / WIPE_DURATION);
      pw = easeInOutCubic(t);

      const dist = vw * 0.65;
      if (t < 0.42) {
        const k = t / 0.42;
        clawdWipeOffsetX = -dist * (k * k * k);
      } else if (t < 0.52) {
        clawdWipeOffsetX = dist;
      } else {
        const k = (t - 0.52) / 0.48;
        clawdWipeOffsetX = dist * Math.pow(1 - k, 3);
      }

      if (t >= 1) {
        stateA = stateB;
        wipeActive = false;
        clawdWipeOffsetX = 0;
        lastSwitchDone = now;
        bindHeroPair();
        pw = 0;
      }
    } else if (!prefersReducedMotion && scrollY < vh * 0.35 && now - lastSwitchDone > AUTO_SWITCH_MS) {
      triggerHeroWipe(false);
    }

    drawHero(pw);

    frontSlots.forEach((slot) => {
      const secIdx = Number(slot.dataset.frontSec);
      const secEl = sections[secIdx];
      if (!secEl) return;
      const dy = secEl.offsetTop - scrollY;
      slot.style.transform = 'translate3d(0, ' + dy.toFixed(1) + 'px, 0)';
    });

    floatCards.forEach((card) => {
      const secIdx = Number(card.dataset.secAnchor || 0);
      const baseRot = Number(card.dataset.baseRot || 0);
      const secEl = sections[secIdx];
      if (!secEl) return;
      const d = scrollY - secEl.offsetTop;
      const py = -d * 0.32;
      const tilt = baseRot + d * 0.025;
      const idleY = (!prefersReducedMotion && secIdx === 0) ? Math.sin(now * 0.0022) * 5 : 0;
      card.style.transform = 'translate3d(0, ' + (py + idleY).toFixed(1) + 'px, 0) rotate(' + tilt.toFixed(2) + 'deg)';
    });

    const progress = Math.max(0, Math.min(3, scrollY / vh));
    const poseIdx = progress < 0.55 ? 0 : progress < 1.55 ? 1 : progress < 2.48 ? 2 : 3;
    setClawdPose(poseIdx);

    if (clawdRig) {
      let cx = vw * 0.5;
      let cy = isMob ? vh * 0.48 : vh * 0.51;
      let scale = 1.0;
      let rot = Math.sin(progress * Math.PI * 2) * 4.5;
      let idleBob = prefersReducedMotion ? 0 : Math.sin(now * 0.003) * 6;

      if (progress > 1.4 && progress <= 2.35) {
        const k = Math.sin(((progress - 1.4) / 0.95) * Math.PI);
        if (!isMob) {
          cx -= vw * 0.06 * k;
        } else {
          cy -= vh * 0.115 * k;
          scale = 1.0 - 0.15 * k;
        }
      }

      if (progress > 2.25 && landingSlot) {
        const dropT = easeInOutCubic(Math.min(1, (progress - 2.25) / 0.72));
        const slotRect = landingSlot.getBoundingClientRect();
        const rigH = isMob ? 94 : 146;
        const targetH = isMob ? 78 : 122;
        const targetScale = targetH / rigH;
        const targetCx = slotRect.left + slotRect.width * 0.5;
        const targetCy = slotRect.bottom - (targetH * 0.5);

        cx = cx + (targetCx - cx) * dropT;
        cy = cy + (targetCy - cy) * dropT;
        scale = 1.0 + (targetScale - 1.0) * dropT;
        rot = rot * (1 - dropT);
        idleBob = idleBob * (1 - dropT * 0.45);

        if (clawdPoseTag) {
          clawdPoseTag.style.opacity = String(Math.max(0, 1 - dropT * 1.8));
        }
      } else if (clawdPoseTag) {
        clawdPoseTag.style.opacity = '1';
      }

      const wipeX = progress < 0.5 ? clawdWipeOffsetX : 0;

      clawdRig.style.left = cx.toFixed(1) + 'px';
      clawdRig.style.top = cy.toFixed(1) + 'px';
      clawdRig.style.transform =
        'translate(-50%, -50%) translate3d(' + wipeX.toFixed(1) + 'px, ' + idleBob.toFixed(1) + 'px, 0) scale(' + scale.toFixed(3) + ') rotate(' + rot.toFixed(2) + 'deg)';

      if (clawdShadow) {
        clawdShadow.style.opacity = String(progress > 2.7 ? 0.9 : 0.75);
      }
    }

    updateGrokIdle(now);
  }

  // ==================== 6. BOOT & MAIN RAF LOOP ====================
  initWebGL();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(rebuildHeroTextures, 90);
  });

  function raf(now) {
    if (lenis) lenis.raf(now);
    updateScene(now);
    requestAnimationFrame(raf);
  }

  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  ready.then(() => {
    rebuildHeroTextures();
    requestAnimationFrame(raf);
  });
})();
