/* clawd-player.js — plays Jeffrey's exact clawd-buddy sprite frame data (assets/clawd-sprites.js).
   Playback model mirrors clawd-buddy svg.ts/director.ts:
   - "loop"  : intro (i) once, then loop (l) forever
   - "story" : intro (i) + l × N + outro (o), pause, repeat (e.g. cowboy-story: hat on → lasso → hat off)
   - "clip"  : just loop (l) forever (walk cycles, turn-sit)
   Frames switch with visibility, timings are the per-frame ms from the data, crispEdges rendering.
   Only players whose slide is near the viewport tick (IntersectionObserver). */
(function () {
  'use strict';
  const SPRITES = window.CLAWD_SPRITES || {};
  const NS = 'http://www.w3.org/2000/svg';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = (seq) => { let ms = 0; for (let k = 1; k < seq.length; k += 2) ms += seq[k]; return ms; };

  function frameAt(seq, t) {
    let at = 0;
    for (let k = 0; k < seq.length; k += 2) {
      at += seq[k + 1];
      if (t < at) return seq[k];
    }
    return seq.length ? seq[seq.length - 2] : -1;
  }

  function Player(el) {
    this.el = el;
    this.name = el.dataset.clawd;
    this.mode = el.dataset.mode || 'loop';
    this.loops = parseInt(el.dataset.loops || '2', 10);
    this.pause = parseInt(el.dataset.pause || '900', 10);
    this.flip = el.dataset.flip === '1';
    // Optional time window (ms) inside the loop, e.g. m-gym's lifting section.
    this.segFrom = el.dataset.segFrom ? parseFloat(el.dataset.segFrom) : null;
    this.segTo = el.dataset.segTo ? parseFloat(el.dataset.segTo) : null;
    this.pingpong = el.dataset.pingpong === '1';
    this.art = SPRITES[this.name];
    this.active = false;
    this.clock = 0;          // ms elapsed in current clip
    this.last = null;
    this.shown = -1;
    this.queue = [];
    this.build();
  }

  Player.prototype.build = function () {
    if (!this.art) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-45 -80 90 90');
    svg.setAttribute('overflow', 'visible');
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'clawd-svg');
    const flipG = document.createElementNS(NS, 'g');
    if (this.flip) flipG.setAttribute('transform', 'scale(-1 1)');
    svg.appendChild(flipG);
    this.groups = this.art.f.map((markup) => {
      const g = document.createElementNS(NS, 'g');
      g.style.visibility = 'hidden';
      g.innerHTML = markup;
      flipG.appendChild(g);
      return g;
    });
    this.svg = svg;
    this.el.appendChild(svg);
    this.show(this.art.i.length ? this.art.i[0] : (this.art.l.length ? this.art.l[0] : 0));
  };

  Player.prototype.show = function (n) {
    if (!this.groups || n === this.shown) return;
    if (this.shown >= 0 && this.groups[this.shown]) this.groups[this.shown].style.visibility = 'hidden';
    if (this.groups[n]) this.groups[n].style.visibility = 'visible';
    this.shown = n;
    this.el.dataset.frame = String(n);
  };

  // Switch to another clip (used for chains like walk → nerd-reading, coding → code-cheer)
  Player.prototype.setClip = function (name, mode) {
    if (!SPRITES[name] || name === this.name) return;
    const flip = this.flip;
    this.el.innerHTML = '';
    this.name = name;
    this.art = SPRITES[name];
    this.mode = mode || this.mode;
    this.shown = -1;
    this.clock = 0;
    this.flip = flip;
    this.build();
    this.el.dataset.current = name;
  };

  Player.prototype.restart = function () { this.clock = 0; };

  Player.prototype.tick = function (now) {
    if (!this.art) return;
    if (this.last === null) this.last = now;
    const dt = Math.min(100, now - this.last);
    this.last = now;
    if (reduced) return;
    this.clock += dt;
    const a = this.art;
    let f = -1;
    if (this.mode === 'clip' || (!a.i.length && this.mode === 'loop')) {
      const L = total(a.l) || 1;
      if (this.segFrom !== null && this.segTo !== null && this.segTo > this.segFrom) {
        const span = this.segTo - this.segFrom;
        let off = this.clock % (this.pingpong ? span * 2 : span);
        if (this.pingpong && off >= span) off = span * 2 - off;
        f = frameAt(a.l, this.segFrom + Math.min(off, span - 1));
      } else f = frameAt(a.l, this.clock % L);
    } else if (this.mode === 'story') {
      const iMs = total(a.i), lMs = total(a.l), oMs = total(a.o);
      const storyMs = iMs + lMs * this.loops + oMs;
      const t = this.clock % (storyMs + this.pause);
      if (t < iMs) f = frameAt(a.i, t);
      else if (t < iMs + lMs * this.loops) f = frameAt(a.l, (t - iMs) % (lMs || 1));
      else if (t < storyMs) f = frameAt(a.o, t - iMs - lMs * this.loops);
      else f = a.o.length ? a.o[a.o.length - 2] : (a.l.length ? a.l[a.l.length - 2] : 0);
    } else {
      const iMs = total(a.i);
      if (this.clock < iMs) f = frameAt(a.i, this.clock);
      else { const L = total(a.l) || 1; f = frameAt(a.l, (this.clock - iMs) % L); }
    }
    if (f >= 0) this.show(f);
  };

  const players = [];
  function init() {
    document.querySelectorAll('[data-clawd]').forEach((el) => {
      const p = new Player(el);
      el.__clawd = p;
      players.push(p);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const slide = en.target;
        slide.querySelectorAll('[data-clawd]').forEach((el) => {
          const p = el.__clawd;
          if (!p) return;
          const was = p.active;
          p.active = en.isIntersecting;
          if (p.active && !was) {
            p.last = null;
            if (typeof p.onEnter === 'function') p.onEnter();
          }
        });
        slide.classList.toggle('in-view', en.isIntersecting);
      });
    }, { rootMargin: '15% 0px 15% 0px', threshold: 0.01 });
    document.querySelectorAll('section.slide').forEach((s) => io.observe(s));

    // Hero: walk in from the left edge to its stage spot, then settle into nerd-reading.
    const heroWalker = document.querySelector('[data-hero-walk]');
    if (heroWalker && heroWalker.__clawd) {
      const p = heroWalker.__clawd;
      const run = () => {
        if (reduced) { p.setClip('nerd-reading', 'loop'); heroWalker.style.transform = 'none'; return; }
        const stage = heroWalker.parentElement.getBoundingClientRect();
        const dist = stage.left + stage.width / 2 + 60; // from offscreen left to stage center
        const dur = 2600;
        p.setClip('go-walk', 'clip');
        heroWalker.style.transform = 'translateX(' + (-dist) + 'px)';
        const t0 = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          heroWalker.style.transform = 'translateX(' + (-dist * (1 - e)).toFixed(1) + 'px)';
          if (t < 1) requestAnimationFrame(step);
          else { heroWalker.style.transform = 'none'; p.setClip('nerd-reading', 'loop'); }
        };
        requestAnimationFrame(step);
      };
      run();
    }

    // Canvas: alternate coding with code-cheer as tasks get extracted.
    const canvasClawd = document.querySelector('[data-canvas-clawd]');
    if (canvasClawd && canvasClawd.__clawd) {
      const p = canvasClawd.__clawd;
      let cheering = false;
      setInterval(() => {
        if (!p.active || reduced) return;
        cheering = !cheering;
        if (cheering) p.setClip('code-cheer', 'clip');
        else p.setClip('coding', 'loop');
      }, 5200);
    }

    function raf(now) {
      for (const p of players) if (p.active) p.tick(now);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.__clawdPlayers = players;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
