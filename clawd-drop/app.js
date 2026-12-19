/* ==========================================================================
   Student AI Second Brain v2 — Unified SVG Clawd Prop Choreography Engine
   - Lenis 1.1.13 smooth scroll (manual raf)
   - WebGL GLSL liquid-wipe hero shader (SECOND BRAIN <-> AUTOPILOT)
   - ONE unified inline SVG Clawd rig (coffee -> book -> laptop -> cheer)
   - 8 real vector app logos + workflow cards at 1.5x parallax
   - Interactive Notion toggle (triggers Clawd excited hop/nod) + FAQ accordions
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
      if (lenis) lenis.scrollTo(target, { duration: 1.1 });
      else target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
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
  document.querySelectorAll('[data-open-checkout]').forEach((el) => el.addEventListener('click', openModal));
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && !modal.hidden) closeModal(); });

  // ==================== 3. INTERACTIVE NOTION TOGGLE + CLAWD HOP ====================
  let clawdReactStart = -9999;
  const tabConnected = document.getElementById('tab-connected');
  const tabVanilla = document.getElementById('tab-vanilla');
  const viewConnected = document.getElementById('view-connected');
  const viewVanilla = document.getElementById('view-vanilla');
  const notionCard = document.getElementById('notion-card');

  function setNotionMode(mode) {
    const isConn = mode === 'connected';
    if (notionCard) notionCard.dataset.mode = mode;
    if (tabConnected) {
      tabConnected.classList.toggle('is-active', isConn);
      tabConnected.setAttribute('aria-selected', String(isConn));
    }
    if (tabVanilla) {
      tabVanilla.classList.toggle('is-active', !isConn);
      tabVanilla.setAttribute('aria-selected', String(!isConn));
    }
    if (viewConnected) viewConnected.hidden = !isConn;
    if (viewVanilla) viewVanilla.hidden = isConn;
    clawdReactStart = performance.now();
  }

  if (tabConnected) tabConnected.addEventListener('click', () => setNotionMode('connected'));
  if (tabVanilla) tabVanilla.addEventListener('click', () => setNotionMode('vanilla'));

  // ==================== 4. COLLAPSED FAQ ACCORDIONS ====================
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');
    if (!btn || !ans) return;
    btn.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      item.classList.toggle('is-open', opening);
      btn.setAttribute('aria-expanded', String(opening));
      ans.hidden = !opening;
    });
  });

  // ==================== 5. HERO LIQUID-WIPE SHADER ====================
  const heroCanvas = document.getElementById('hero-canvas');
  const HERO_STATES = {
    A: { bg: '#14120b', word: 'SECOND BRAIN', wordColor: [230 / 255, 194 / 255, 84 / 255], badgeBg: '#606485', badgeText: '#eeede8' },
    B: { bg: '#e6c254', word: 'AUTOPILOT', wordColor: [20 / 255, 18 / 255, 11 / 255], badgeBg: '#14120b', badgeText: '#e6c254' }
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
    cBase.width = w; cBase.height = h;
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
    cWord.width = w; cWord.height = h;
    const gWord = cWord.getContext('2d');
    const maxW = isMob ? w * 0.9 : Math.min(w * 0.9, 1320);
    let fontSize = isMob ? 120 : 280;
    gWord.font = '400 ' + fontSize + 'px Anton, Impact, sans-serif';
    const measured = gWord.measureText(st.word).width;
    if (measured > 0) fontSize = Math.floor(fontSize * (maxW / measured));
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
    cOver.width = w; cOver.height = h;
    const gOver = cOver.getContext('2d');
    const bx = isMob ? w - 64 : w - 160;
    const by = isMob ? 116 : 162;
    const br = isMob ? 40 : 58;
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
      if (i === 0) gOver.moveTo(x, y); else gOver.lineTo(x, y);
    }
    gOver.closePath();
    gOver.fillStyle = st.badgeBg;
    gOver.fill();
    gOver.fillStyle = st.badgeText;
    gOver.textAlign = 'center';
    gOver.textBaseline = 'middle';
    gOver.font = '400 ' + (isMob ? 20 : 28) + 'px Anton, Impact, sans-serif';
    gOver.fillText('$29', 0, isMob ? -8 : -11);
    gOver.font = '700 ' + (isMob ? 9.5 : 12) + 'px "Archivo Narrow", sans-serif';
    gOver.fillText('ONE-TIME', 0, isMob ? 11 : 16);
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
    const vsSrc = 'attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}';
    const fsSrc = [
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform sampler2D uTA,uTB,uWA,uWB,uOA,uOB;',
      'uniform vec3 uCwA,uCwB;',
      'uniform float uPw,uWordBase,uWordCap;',
      'void main(){',
      '  vec2 uv=vUv; float pw=uPw;',
      '  float wave=0.045*sin(uv.y*7.0+pw*6.2831853)+0.025*sin(uv.y*15.0-pw*9.0);',
      '  float edge=mix(1.12,-0.12,pw)+wave*smoothstep(0.0,0.15,pw)*smoothstep(1.0,0.85,pw);',
      '  float onNew=step(edge,uv.x);',
      '  float near=exp(-pow((uv.x-edge)/0.16,2.0));',
      '  float s=sin((uv.y-uWordBase)/max(uWordCap,0.05)*6.2831853+1.2);',
      '  float bend=0.07*near*s*smoothstep(0.0,0.12,pw)*smoothstep(1.0,0.88,pw);',
      '  vec2 uvOld=uv+vec2(pw*0.30+bend,0.0);',
      '  vec2 uvNew=uv+vec2(-(1.0-pw)*0.22+bend,0.0);',
      '  float maskOld=(uvOld.x>=0.0&&uvOld.x<=1.0)?texture2D(uWA,uvOld).a:0.0;',
      '  float maskNew=(uvNew.x>=0.0&&uvNew.x<=1.0)?texture2D(uWB,uvNew).a:0.0;',
      '  vec3 col=mix(texture2D(uTA,uv).rgb,texture2D(uTB,uv).rgb,onNew);',
      '  col=mix(col,uCwA,maskOld*(1.0-onNew));',
      '  col=mix(col,uCwB,maskNew*onNew);',
      '  vec4 over=mix(texture2D(uOA,uv),texture2D(uOB,uv),onNew);',
      '  col=mix(col,over.rgb,over.a);',
      '  gl_FragColor=vec4(col,1.0);',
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
    ['tA', 'tB', 'wA', 'wB', 'oA', 'oB'].forEach((k) => { if (glTex[k]) gl.deleteTexture(glTex[k]); });
    const la = cachedLayers[stateA];
    const lb = cachedLayers[stateB];
    glTex.tA = createGlTex(la.cBase); glTex.tB = createGlTex(lb.cBase);
    glTex.wA = createGlTex(la.cWord); glTex.wB = createGlTex(lb.cWord);
    glTex.oA = createGlTex(la.cOver); glTex.oB = createGlTex(lb.cOver);
  }

  function rebuildHeroTextures() {
    if (!heroCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(heroCanvas.clientWidth * dpr));
    const h = Math.max(320, Math.floor(heroCanvas.clientHeight * dpr));
    heroCanvas.width = w; heroCanvas.height = h;
    cachedLayers.A = buildOffscreenLayers('A', w, h);
    cachedLayers.B = buildOffscreenLayers('B', w, h);
    if (gl && glProg) { gl.viewport(0, 0, w, h); bindHeroPair(); }
  }

  function drawHero(pw) {
    if (!heroCanvas) return;
    if (gl && glProg && glTex.tA) {
      gl.useProgram(glProg);
      [['uTA', glTex.tA], ['uTB', glTex.tB], ['uWA', glTex.wA], ['uWB', glTex.wB], ['uOA', glTex.oA], ['uOB', glTex.oB]]
        .forEach(([uName, tex], idx) => {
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
      const normX = Math.max(0, Math.min(1, ((rect.left + rect.right) * 0.5) / vw));
      const delay = Math.round(Math.max(0, Math.min(1, (1.12 - normX) / 1.24)) * WIPE_DURATION * 0.78);
      wipeTimers.push(setTimeout(() => el.classList.toggle('is-state-b', isB), delay));
    });
  }

  function triggerHeroWipe(instant) {
    const next = stateA === 'A' ? 'B' : 'A';
    if (instant) {
      stateA = next; stateB = next; wipeActive = false; clawdWipeOffsetX = 0; lastSwitchDone = performance.now();
      bindHeroPair();
      document.body.dataset.heroState = next;
      document.querySelectorAll('.wipe-item').forEach((el) => el.classList.toggle('is-state-b', next === 'B'));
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
  if (heroWordTrigger) heroWordTrigger.addEventListener('click', () => triggerHeroWipe(false));

  // ==================== 6. OFFICIAL 2D GROKIDLE ANIMATION ====================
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
    let lo = 0, hi = grokFrames.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (grokFrames[mid][0] <= t) lo = mid; else hi = mid - 1;
    }
    if (lo !== lastGrokIdx) {
      lastGrokIdx = lo;
      grokMarkEl.innerHTML = grokFrames[lo][1];
    }
  }

  // ==================== 7. UNIFIED SVG CLAWD RIG CHOREOGRAPHY ====================
  const clawdRig = document.getElementById('clawd-rig');
  const clawdPoseTag = document.getElementById('clawd-pose-tag');
  const clBodyWrap = document.getElementById('cl-body-wrap');
  const clArmL = document.getElementById('cl-arm-l');
  const clArmR = document.getElementById('cl-arm-r');
  const clEyes = document.getElementById('cl-eyes');
  const clEyeL = document.getElementById('cl-eye-l');
  const clEyeR = document.getElementById('cl-eye-r');
  const clCoffee = document.getElementById('cl-prop-coffee');
  const clSteam1 = document.getElementById('cl-steam-1');
  const clSteam2 = document.getElementById('cl-steam-2');
  const clSteam3 = document.getElementById('cl-steam-3');
  const clBook = document.getElementById('cl-prop-book');
  const clLaptop = document.getElementById('cl-prop-laptop');
  const clLaptopLid = document.getElementById('cl-laptop-lid');
  const clCode1 = document.getElementById('cl-code-1');
  const clCode2 = document.getElementById('cl-code-2');
  const clSparkles = document.getElementById('cl-cheer-sparkles');

  const landingSlot = document.getElementById('clawd-landing-slot');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax="1.5"]'));
  const frontSlots = Array.from(document.querySelectorAll('.front-slot'));
  const sections = Array.from(document.querySelectorAll('.sec'));

  // Subtle mouse gaze
  let mouseNX = 0, mouseNY = 0;
  window.addEventListener('pointermove', (e) => {
    mouseNX = (e.clientX / (window.innerWidth || 1440) - 0.5) * 2;
    mouseNY = (e.clientY / (window.innerHeight || 900) - 0.5) * 2;
  }, { passive: true });

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  const TAGS = ['MORNING COFFEE', 'READING SYLLABUS', 'RUNNING WORKFLOWS', 'SYNCING NOTION', 'SQUAD READY'];

  function updateClawdProps(sc, now) {
    // Smooth continuous prop weights across sc (0..5)
    const coffeeAmt = 1 - smoothstep(0.35, 0.85, sc);
    const bookAmt = smoothstep(0.40, 0.88, sc) * (1 - smoothstep(1.35, 1.85, sc));
    const laptopAmt = smoothstep(1.40, 1.88, sc) * (1 - smoothstep(3.35, 3.85, sc));
    const cheerAmt = smoothstep(3.45, 3.92, sc);

    // Label tag
    if (clawdPoseTag) {
      const tagIdx = sc < 0.55 ? 0 : sc < 1.55 ? 1 : sc < 2.55 ? 2 : sc < 3.55 ? 3 : 4;
      clawdPoseTag.textContent = TAGS[tagIdx];
      clawdPoseTag.style.opacity = String(clamp(1 - cheerAmt * 1.8, 0, 1));
    }

    // Idle breathing + toggle hop reaction
    const breath = prefersReducedMotion ? 0 : Math.sin(now * 0.0032) * 0.018;
    const reactElapsed = now - clawdReactStart;
    const reactHop = (reactElapsed >= 0 && reactElapsed < 420)
      ? Math.sin((reactElapsed / 420) * Math.PI) * -3.2
      : 0;
    const bookBob = (!prefersReducedMotion && bookAmt > 0.05) ? Math.sin(now * 0.004) * 0.45 * bookAmt : 0;

    if (clBodyWrap) {
      clBodyWrap.setAttribute(
        'transform',
        'translate(0, ' + (reactHop + bookBob).toFixed(2) + ') scale(1, ' + (1 + breath).toFixed(3) + ')'
      );
    }

    // Eyes: natural blink + mouse gaze + book reading scan
    const blinkCycle = now % 3500;
    const blinkScale = (!prefersReducedMotion && blinkCycle > 3360) ? 0.15 : 1.0;
    const scanX = (!prefersReducedMotion && bookAmt > 0.1) ? Math.sin(now * 0.0045) * 1.1 * bookAmt : 0;
    const gazeX = clamp(mouseNX * 0.7 + scanX, -1.2, 1.2);
    const gazeY = clamp(mouseNY * 0.45 + bookAmt * 0.7 + laptopAmt * 0.4, -0.7, 1.1);
    if (clEyes) clEyes.setAttribute('transform', 'translate(' + gazeX.toFixed(2) + ', ' + gazeY.toFixed(2) + ')');
    if (clEyeL) clEyeL.setAttribute('transform', 'translate(0, ' + (-13 * (1 - blinkScale)).toFixed(2) + ') scale(1, ' + blinkScale.toFixed(2) + ')');
    if (clEyeR) clEyeR.setAttribute('transform', 'translate(0, ' + (-13 * (1 - blinkScale)).toFixed(2) + ') scale(1, ' + blinkScale.toFixed(2) + ')');

    // Arms: blended continuously across coffee wave -> book hold -> laptop typing -> cheer up!
    const waveAngle = (!prefersReducedMotion) ? Math.sin(now * 0.0065) * 26 : 0;
    const typeL = (!prefersReducedMotion) ? Math.sin(now * 0.022) * 14 : 0;
    const typeR = (!prefersReducedMotion) ? Math.cos(now * 0.022) * 14 : 0;
    const cheerWave = (!prefersReducedMotion) ? Math.sin(now * 0.007) * 8 : 0;

    const armLRot =
      coffeeAmt * (34 + waveAngle) +
      bookAmt * (-22) +
      laptopAmt * (-14 + typeL) +
      cheerAmt * (58 + cheerWave);

    const armRRot =
      coffeeAmt * (-28) +
      bookAmt * (22) +
      laptopAmt * (12 + typeR) +
      cheerAmt * (-58 - cheerWave);

    const cheerLift = (-3.2 * cheerAmt).toFixed(2);
    if (clArmL) clArmL.setAttribute('transform', 'translate(0, ' + cheerLift + ') rotate(' + armLRot.toFixed(1) + ' -9 -10)');
    if (clArmR) clArmR.setAttribute('transform', 'translate(0, ' + cheerLift + ') rotate(' + armRRot.toFixed(1) + ' 8 -10)');

    // PROP 1: Coffee Mug + Steam (Screen 0 -> stows down smoothly)
    if (clCoffee) {
      const cy = (1 - coffeeAmt) * 11;
      const cs = 0.55 + coffeeAmt * 0.45;
      const cr = (1 - coffeeAmt) * 22;
      clCoffee.setAttribute('opacity', coffeeAmt.toFixed(3));
      clCoffee.setAttribute('transform', 'translate(0, ' + cy.toFixed(2) + ') rotate(' + cr.toFixed(1) + ' 12 -14) scale(' + cs.toFixed(3) + ')');
      if (!prefersReducedMotion && coffeeAmt > 0.05) {
        const s1 = (now * 0.004) % 3;
        const s2 = ((now * 0.004) + 1.2) % 3;
        const s3 = ((now * 0.004) + 2.1) % 3;
        if (clSteam1) clSteam1.setAttribute('transform', 'translate(' + (Math.sin(now * 0.005) * 0.6).toFixed(2) + ', ' + (-s1).toFixed(2) + ')');
        if (clSteam2) clSteam2.setAttribute('transform', 'translate(' + (Math.cos(now * 0.0045) * 0.6).toFixed(2) + ', ' + (-s2).toFixed(2) + ')');
        if (clSteam3) clSteam3.setAttribute('transform', 'translate(' + (Math.sin(now * 0.006) * 0.5).toFixed(2) + ', ' + (-s3).toFixed(2) + ')');
      }
    }

    // PROP 2: Open Book / Syllabus (Screen 1 -> pulls up & opens smoothly)
    if (clBook) {
      const by = (1 - bookAmt) * 12;
      const bScaleY = 0.25 + bookAmt * 0.75;
      const bScaleX = 0.65 + bookAmt * 0.35;
      clBook.setAttribute('opacity', bookAmt.toFixed(3));
      clBook.setAttribute('transform', 'translate(0, ' + by.toFixed(2) + ') scale(' + bScaleX.toFixed(3) + ', ' + bScaleY.toFixed(3) + ')');
    }

    // PROP 3: Sleek Dark Laptop (Screens 2-3 -> pulls out & lid opens smoothly)
    if (clLaptop) {
      const ly = (1 - laptopAmt) * 12;
      const ls = 0.5 + laptopAmt * 0.5;
      clLaptop.setAttribute('opacity', laptopAmt.toFixed(3));
      clLaptop.setAttribute('transform', 'translate(0, ' + ly.toFixed(2) + ') scale(' + ls.toFixed(3) + ')');
      if (clLaptopLid) {
        const lidOpen = 0.15 + laptopAmt * 0.85;
        clLaptopLid.setAttribute('transform', 'translate(0, ' + (-5 * (1 - lidOpen)).toFixed(2) + ') scale(1, ' + lidOpen.toFixed(3) + ')');
      }
      if (!prefersReducedMotion && laptopAmt > 0.2) {
        if (clCode1) clCode1.setAttribute('width', (4.5 + Math.sin(now * 0.012) * 1.4).toFixed(2));
        if (clCode2) clCode2.setAttribute('width', (6.8 + Math.cos(now * 0.015) * 1.6).toFixed(2));
      }
    }

    // Cheer sparkles (Screen 4)
    if (clSparkles) {
      const spPulse = prefersReducedMotion ? 1 : 0.65 + Math.sin(now * 0.008) * 0.35;
      clSparkles.setAttribute('opacity', (cheerAmt * spPulse).toFixed(3));
    }
  }

  function updateScene(now) {
    const scrollY = getScrollY();
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const isMob = vw <= 820;

    // Hero wipe
    let pw = 0;
    if (wipeActive) {
      const t = Math.min(1, (now - wipeStart) / WIPE_DURATION);
      pw = easeInOutCubic(t);
      const dist = vw * 0.65;
      if (t < 0.42) clawdWipeOffsetX = -dist * Math.pow(t / 0.42, 3);
      else if (t < 0.52) clawdWipeOffsetX = dist;
      else clawdWipeOffsetX = dist * Math.pow(1 - (t - 0.52) / 0.48, 3);
      if (t >= 1) {
        stateA = stateB; wipeActive = false; clawdWipeOffsetX = 0; lastSwitchDone = now;
        bindHeroPair(); pw = 0;
      }
    } else if (!prefersReducedMotion && scrollY < vh * 0.35 && now - lastSwitchDone > AUTO_SWITCH_MS) {
      triggerHeroWipe(false);
    }
    drawHero(pw);

    // Sync Front Accent Layer (z-30)
    frontSlots.forEach((slot) => {
      const secEl = sections[Number(slot.dataset.frontSec)];
      if (!secEl) return;
      slot.style.transform = 'translate3d(0, ' + (secEl.offsetTop - scrollY).toFixed(1) + 'px, 0)';
    });

    // 1.5x Parallax for App Badges & Workflow Cards (with subtle spin d * 0.00045 rad/px -> ~0.0258 deg/px)
    parallaxItems.forEach((el) => {
      const secIdx = Number(el.dataset.secAnchor || 0);
      const baseRot = Number(el.dataset.baseRot || 0);
      const secEl = sections[secIdx];
      if (!secEl) return;
      const d = scrollY - secEl.offsetTop;
      const py = -d * 0.34;
      const rot = baseRot + d * 0.0258;
      const idleY = (!prefersReducedMotion && secIdx === 0) ? Math.sin(now * 0.0022 + baseRot) * 5 : 0;
      el.style.transform = 'translate3d(0, ' + (py + idleY).toFixed(1) + 'px, 0) rotate(' + rot.toFixed(2) + 'deg)';
    });

    // Scroll progress sc (0..5)
    const sc = Math.max(0, Math.min(5, scrollY / vh));
    updateClawdProps(sc, now);

    if (clawdRig) {
      let cx = vw * 0.5;
      let cy = isMob ? vh * 0.47 : vh * 0.51;
      let scale = 1.0;
      let rot = Math.sin(sc * Math.PI * 1.5) * 3.5;
      let idleBob = prefersReducedMotion ? 0 : Math.sin(now * 0.003) * 5.5;

      // Screen 3 (Notion interactive card): shift Clawd cleanly beside the card (desktop) or into gap above it (mobile)
      if (sc > 2.35 && sc <= 3.45) {
        const k = Math.sin(((sc - 2.35) / 1.1) * Math.PI);
        if (!isMob) {
          cx -= vw * 0.135 * k;
        } else {
          cy -= vh * 0.13 * k;
          scale = 1.0 - 0.18 * k;
        }
      }

      // Screen 4 -> 5: Drop cleanly into #clawd-landing-slot between GrokIdle & Felipe, then stay parked with Screen 4!
      if (sc > 3.25 && landingSlot) {
        const dropT = easeInOutCubic(Math.min(1, (sc - 3.25) / 0.72));
        const slotRect = landingSlot.getBoundingClientRect();
        const rigH = isMob ? 98 : 152;
        const targetH = isMob ? 78 : 122;
        const targetScale = targetH / rigH;
        const targetCx = slotRect.left + slotRect.width * 0.5;
        const targetCy = slotRect.bottom - (targetH * 0.5);

        cx = cx + (targetCx - cx) * dropT;
        cy = cy + (targetCy - cy) * dropT;
        scale = 1.0 + (targetScale - 1.0) * dropT;
        rot = rot * (1 - dropT);
        idleBob = idleBob * (1 - dropT * 0.45);
      }

      const wipeX = sc < 0.5 ? clawdWipeOffsetX : 0;
      clawdRig.style.left = cx.toFixed(1) + 'px';
      clawdRig.style.top = cy.toFixed(1) + 'px';
      clawdRig.style.transform =
        'translate(-50%, -50%) translate3d(' + wipeX.toFixed(1) + 'px, ' + idleBob.toFixed(1) + 'px, 0) scale(' + scale.toFixed(3) + ') rotate(' + rot.toFixed(2) + 'deg)';
    }

    updateGrokIdle(now);
  }

  // ==================== 8. BOOT & MAIN RAF LOOP ====================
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
