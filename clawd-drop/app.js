/* v4: 13-slide student scroll deck — layout preview, no Clawd rendered */
(function () {
  'use strict';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==================== Lenis smooth scroll ====================
  let lenis = null;
  if (window.Lenis && !prefersReducedMotion) {
    lenis = new window.Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
  }
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { duration: 1.2 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }
  document.querySelectorAll('a[href^="#slide-"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      scrollToTarget(t);
    });
  });

  // ==================== Nav: transparent on hero, frosted after ====================
  function syncNav() {
    document.body.classList.toggle('nav-scrolled', window.scrollY > window.innerHeight * 0.55);
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  window.addEventListener('resize', syncNav);
  syncNav();

  // ==================== Checkout modal ====================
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
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ==================== Notion toggle ====================
  const tabs = Array.from(document.querySelectorAll('.nc-tab'));
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
    document.querySelectorAll('.nc-body').forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.mode; });
  }));

  // ==================== FAQ accordion ====================
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-q').forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        if (b.nextElementSibling) b.nextElementSibling.hidden = true;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        if (btn.nextElementSibling) btn.nextElementSibling.hidden = false;
      }
    });
  });

  // ==================== Hero gold liquid wipe ====================
  const heroCanvas = document.getElementById('hero-canvas');
  const gl = heroCanvas ? (heroCanvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }) || heroCanvas.getContext('experimental-webgl')) : null;
  let heroProg = null, heroU = {}, heroStart = -1, heroGold = false, heroNextFlip = 4200;
  const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*0.5+0.5;gl_Position=vec4(p,0.,1.);}';
  const FRAG = [
    'precision mediump float;varying vec2 v;uniform float uProg;uniform float uAspect;uniform float uTime;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    'return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
    'void main(){',
    ' float x=v.x; float y=1.0-v.y;',
    ' float n=noise(vec2(y*3.0,uTime*0.15))*0.08+noise(vec2(y*9.0,3.0))*0.025;',
    ' float bend=sin(y*3.14159)*0.16;',
    ' float edge=-0.35+uProg*1.75+bend+n;',
    ' float m=smoothstep(edge+0.012,edge-0.012,x);',
    ' vec3 gold=vec3(0.902,0.761,0.329);',
    ' gl_FragColor=vec4(gold*m,m);',
    '}'
  ].join('\n');
  function compile(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  if (gl) {
    heroProg = gl.createProgram();
    gl.attachShader(heroProg, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(heroProg, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(heroProg);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(heroProg, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uProg', 'uAspect', 'uTime'].forEach((n) => { heroU[n] = gl.getUniformLocation(heroProg, n); });
  }
  function resizeHero() {
    if (!heroCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroCanvas.width = Math.round(heroCanvas.clientWidth * dpr);
    heroCanvas.height = Math.round(heroCanvas.clientHeight * dpr);
  }
  window.addEventListener('resize', resizeHero);
  resizeHero();
  function drawHero(now) {
    if (!gl || !heroProg) return;
    gl.viewport(0, 0, heroCanvas.width, heroCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    let prog = heroGold ? 1 : 0;
    if (heroStart >= 0) {
      const t = Math.min(1, (now - heroStart) / 1350);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      prog = heroGold ? 1 - e : e;
      const goldNow = heroGold ? e < 0.5 : e >= 0.5;
      document.body.classList.toggle('hero-gold', goldNow);
      if (t >= 1) { heroGold = !heroGold; heroStart = -1; heroNextFlip = now + 3800; prog = heroGold ? 1 : 0; }
    } else if (now > heroNextFlip && !prefersReducedMotion && window.scrollY < window.innerHeight * 0.6) {
      heroStart = now;
    }
    // Only animate while hero is near viewport
    if (window.scrollY > window.innerHeight * 1.2 && prog === 0) return;
    gl.useProgram(heroProg);
    gl.uniform1f(heroU.uProg, prog);
    gl.uniform1f(heroU.uAspect, heroCanvas.width / Math.max(1, heroCanvas.height));
    gl.uniform1f(heroU.uTime, now / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }


  // ==================== Exam Prep quiz card ====================
  const quiz = [
    ['What is the worst-case time complexity of binary heap insert?', 'O(log n) — the new element bubbles up at most the height of the heap.'],
    ['Which traversal of a BST visits keys in sorted order?', 'In-order traversal: left subtree, node, right subtree.'],
    ['Why is a hash table lookup O(1) on average?', 'The hash function maps a key straight to its bucket, so no search through other keys is needed.'],
  ];
  let qi = 0;
  const qEl = document.getElementById('qz-q'), aWrap = document.getElementById('qz-a'), aText = document.getElementById('qz-a-text');
  const revealBtn = document.getElementById('qz-reveal'), nextBtn = document.getElementById('qz-next'), countEl = document.getElementById('qz-count');
  function renderQ() {
    if (!qEl) return;
    qEl.textContent = quiz[qi][0];
    aText.textContent = quiz[qi][1];
    countEl.textContent = (qi + 1) + ' / ' + quiz.length;
    aWrap.hidden = true; revealBtn.hidden = false; nextBtn.hidden = true;
  }
  if (revealBtn) revealBtn.addEventListener('click', () => { aWrap.hidden = false; revealBtn.hidden = true; nextBtn.hidden = false; });
  if (nextBtn) nextBtn.addEventListener('click', () => { qi = (qi + 1) % quiz.length; renderQ(); });

  // ==================== 3D app orbit (side-view ellipse) ====================
  const orbitScene = document.getElementById('orbit-scene');
  const orbs = Array.from(document.querySelectorAll('.orb'));
  function updateOrbit(now) {
    if (!orbitScene || !orbs.length) return;
    const rect = orbitScene.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
    const mob = window.innerWidth <= 820;
    const rx = mob ? Math.min(rect.width * 0.41, 170) : Math.min(rect.width * 0.37, 530);
    const ry = mob ? 112 : 128;
    const n = orbs.length;
    const spin = prefersReducedMotion ? 0 : now / 1000 * 0.22;
    orbs.forEach((el, i) => {
      const a = spin + (i / n) * Math.PI * 2;
      const x = Math.sin(a) * rx;
      const depth = Math.cos(a);            // +1 = front (closest), -1 = back
      const y = depth * ry;                  // front items sit lower (side view of a tilted ring)
      const s = 0.68 + (depth + 1) * 0.24;    // 0.68 back → 1.16 front
      const front = depth > -0.05;
      el.style.transform = 'translate(-50%, -50%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
      el.style.zIndex = front ? 6 : 1;
      el.style.opacity = (0.5 + (depth + 1) * 0.25).toFixed(3);
      el.style.filter = front ? 'none' : 'brightness(0.8)';
    });
  }

  // ==================== GrokIdle frames ====================
  const grokMarkEl = document.getElementById('grok-mark');
  let grokFrames = null, grokPeriod = 36215, lastGrokIdx = -1;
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
    if (lo !== lastGrokIdx) { lastGrokIdx = lo; grokMarkEl.innerHTML = grokFrames[lo][1]; }
  }

  function raf(now) {
    if (lenis) lenis.raf(now);
    drawHero(now);
    updateOrbit(now);
    updateGrokIdle(now);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  window.__deckReady = true;
})();
