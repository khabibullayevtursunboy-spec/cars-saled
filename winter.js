/* =====================================================
   winter.js — qish / Yangi yil (winter.css bilan birga)
   1) yog'ayotgan qor (kursordan qochadi)
   2) qirov: kartalar ustida qor, sosulkalar, yaltirash
   3) logo ustida Qorbobo qalpoqchasi + qor chana
   4) Yangi yilgacha sanoq + "Yangi yil aksiyasi" tugmasi
   Avtomatik: 1-dekabr — 15-yanvar. Sinab ko'rish: sahifa manziliga ?winter=1 qo'shing.
   ===================================================== */
(() => {
  'use strict';

  /* ---------- sozlama ---------- */
  const CTA_TEXT = 'Yangi yil aksiyasi 🎁';
  const CTA_LINK = './mashinalar.html#contact';
  const FLAKES_DESKTOP = 95;
  const FLAKES_MOBILE = 45;

  const now = new Date();
  const m = now.getMonth();
  const d = now.getDate();
  const inSeason = m === 11 || (m === 0 && d <= 15);
  const forced = /[?&]winter=1/.test(location.search);
  if (!inSeason && !forced) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const svgUrl = (svg) => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';

  /* fun.js uchun qishcha emoji va gaplar */
  window.FX_EMOJIS = ['❄️', '🎄', '🎁', '⛄', '✨', '⭐', '🎅', '🦌', '🚗'];
  window.FX_TOASTS = [
    'Qorbobo yo\'lda! 🎅🛷',
    'Yangi yil muborak bo\'lsin! 🎄',
    'Sovg\'a uchun mashina — zo\'r g\'oya 🎁',
    'Qor yog\'yapti, gaz bosing! ❄️🚗',
    'Sovuqda ham motor yonadi 🔥',
    'Qorbobo mashinasini bizdan oladi 😎',
    'Brrr! Shunday sovuqda issiq salon yaxshi-da ☕',
    'Yangi yilda yangi mashina! 🎉'
  ];

  /* ---------- SVG bezaklar (CSS o'zgaruvchilari orqali) ---------- */
  const SNOWCAP =
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="18" viewBox="0 0 120 18">' +
    '<path d="M0 0H120V7 Q112 17 102 8 Q94 15 84 7 Q74 18 62 8 Q52 16 42 7 Q30 18 20 8 Q9 14 0 7Z" fill="#f4faff"/>' +
    '<path d="M0 0H120V3H0Z" fill="#ffffff"/></svg>';
  const ICICLES =
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="26" viewBox="0 0 180 26">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>' +
    '<stop offset="1" stop-color="#9fd4ff" stop-opacity=".08"/></linearGradient></defs>' +
    '<path d="M0 0H180V3 L172 3 L168 22 L163 3 L150 3 L146 14 L141 3 L120 3 L115 26 L109 3 L92 3 L88 12 L84 3 L62 3 L57 20 L52 3 L34 3 L30 11 L26 3 L10 3 L6 16 L2 3 L0 3Z" fill="url(#g)"/></svg>';
  const HAT =
    '<svg class="santa-hat" viewBox="0 0 44 34" aria-hidden="true">' +
    '<path d="M6 25 C7 9 22 1 37 12 C32 14 30 19 31 25 Z" fill="#e5322d"/>' +
    '<path d="M6 25 C7 17 11 11 17 7 C14 13 13 19 14 25Z" fill="#ff6a5f" opacity=".55"/>' +
    '<rect x="2" y="22" width="34" height="9" rx="4.5" fill="#ffffff"/>' +
    '<circle cx="37" cy="12" r="4.8" fill="#ffffff"/></svg>';

  const root = document.documentElement;
  root.style.setProperty('--snowcap', svgUrl(SNOWCAP));
  root.style.setProperty('--icicles', svgUrl(ICICLES));

  /* =====================================================
     1) YOG'AYOTGAN QOR
     ===================================================== */
  let canvas, ctx, W = 0, H = 0, dpr = 1;
  let flakes = [];
  let wind = 0, windTarget = 0;
  let mouse = { x: -999, y: -999 };
  let raf = 0, last = 0, snowOn = true;

  const sprite = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.35, 'rgba(255,255,255,.85)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return c;
  })();

  function makeFlake(initial, temp) {
    const r = 1.2 + Math.pow(Math.random(), 2) * 3.6;
    return {
      x: rand(0, W),
      y: initial ? rand(0, H) : rand(-30, -5),
      r,
      vy: 18 + r * 14 + (temp ? rand(40, 90) : 0),
      sw: 10 + r * 6,
      ph: rand(0, Math.PI * 2),
      a: Math.min(0.95, 0.35 + r / 6),
      temp: !!temp
    };
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    wind += (windTarget - wind) * Math.min(1, dt * 1.5);
    ctx.clearRect(0, 0, W, H);
    const R = 100;
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      f.y += f.vy * dt;
      f.ph += dt * (0.6 + f.r * 0.12);
      f.x += Math.sin(f.ph) * f.sw * dt + wind * (0.4 + f.r * 0.2) * dt;

      if (fine) {
        const dx = f.x - mouse.x;
        const dy = f.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R && d2 > 1) {
          const dist = Math.sqrt(d2);
          const k = (1 - dist / R) * 260 * dt;
          f.x += (dx / dist) * k;
          f.y += (dy / dist) * k * 0.5;
        }
      }

      if (f.x > W + 30) f.x = -30;
      else if (f.x < -30) f.x = W + 30;
      if (f.y > H + 10) {
        if (f.temp) {
          flakes.splice(i, 1);
          continue;
        }
        Object.assign(f, makeFlake(false, false));
      }
      ctx.globalAlpha = f.a;
      ctx.drawImage(sprite, f.x - f.r * 2, f.y - f.r * 2, f.r * 4, f.r * 4);
    }
    ctx.globalAlpha = 1;
  }

  function startSnow() {
    if (raf || reduce) return;
    canvas.style.display = '';
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stopSnow() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (canvas) {
      ctx.clearRect(0, 0, W, H);
      canvas.style.display = 'none';
    }
  }

  window.winterBlizzard = function () {
    if (reduce || !snowOn || !canvas) return;
    for (let i = 0; i < 230; i++) {
      const f = makeFlake(false, true);
      f.x = rand(-250, W);
      f.y = rand(-H * 0.4, 0);
      flakes.push(f);
    }
    windTarget = 320;
    setTimeout(() => (windTarget = 0), 3500);
  };

  function mountSnow() {
    canvas = document.createElement('canvas');
    canvas.className = 'snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    resize();
    const count = innerWidth < 760 ? FLAKES_MOBILE : FLAKES_DESKTOP;
    for (let i = 0; i < count; i++) flakes.push(makeFlake(true, false));
    addEventListener('resize', resize);
    if (fine) {
      addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });
      document.addEventListener('mouseleave', () => (mouse.x = mouse.y = -999));
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (snowOn) startSnow();
    });

    /* yoqish / o'chirish tugmasi */
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'snow-toggle';
    btn.textContent = '❄️';
    btn.setAttribute('aria-label', 'Qorni yoqish yoki o\'chirish');
    let saved = null;
    try { saved = localStorage.getItem('winter-snow'); } catch (e) { /* ignore */ }
    snowOn = saved !== 'off';
    btn.setAttribute('aria-pressed', String(snowOn));
    btn.addEventListener('click', () => {
      snowOn = !snowOn;
      btn.setAttribute('aria-pressed', String(snowOn));
      try { localStorage.setItem('winter-snow', snowOn ? 'on' : 'off'); } catch (e) { /* ignore */ }
      snowOn ? startSnow() : stopSnow();
    });
    document.body.appendChild(btn);

    if (snowOn) startSnow();
    else stopSnow();
  }

  /* =====================================================
     2) QIROV: qor "qalpoqlar" va yaltirashlar
     ===================================================== */
  const CAP_SELECTOR = '.car-card, .hero-card, .showcase-card-main, .form-wrap, .home-cta-box, .hero-actions .btn-lg';
  function addCaps() {
    $$(CAP_SELECTOR).forEach((el) => {
      if (el.dataset.cap) return;
      el.dataset.cap = '1';
      const cap = document.createElement('i');
      cap.className = 'snowcap';
      cap.setAttribute('aria-hidden', 'true');
      el.insertBefore(cap, el.firstChild);
    });
  }

  function twinkle() {
    if (reduce || document.hidden) return;
    const vis = $$('.car-card, .feature, .contact-card, .hero-card, .form-wrap, .pill, .btn-lg, .showcase-card-main').filter((el) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && r.width > 40;
    });
    if (!vis.length) return;
    const el = pick(vis);
    const s = document.createElement('span');
    s.className = 'frost-twinkle';
    s.textContent = pick(['✦', '✧', '❄']);
    s.style.left = rand(8, 92) + '%';
    s.style.top = pick(['4%', '94%', rand(12, 88) + '%']);
    el.appendChild(s);
    setTimeout(() => s.remove(), 1600);
  }

  /* =====================================================
     3) QORBOBO QALPOQCHASI + CHANA
     ===================================================== */
  function addHats() {
    $$('.brand-mark').forEach((b) => {
      if (b.dataset.hat) return;
      b.dataset.hat = '1';
      b.insertAdjacentHTML('beforeend', HAT);
    });
  }
  function swapSled() {
    const body = $('.fx-car-body');
    if (body && !body.dataset.sled) {
      body.dataset.sled = '1';
      body.textContent = '🛷';
      const smoke = $('.fx-smoke');
      if (smoke) smoke.textContent = '❄️';
    }
  }

  /* =====================================================
     4) YANGI YILGACHA SANOQ
     ===================================================== */
  function mountCountdown() {
    const host = $('.hero-copy');
    if (!host || $('.ny-box')) return;
    const box = document.createElement('div');
    box.className = 'ny-box';

    const isNewYear = m === 0; // 1-15 yanvar
    if (isNewYear) {
      box.innerHTML =
        '<div class="ny-label"><span class="ny-tree">🎄</span></div>' +
        '<div class="ny-done">Yangi yil muborak! 🎉</div>' +
        '<a class="btn btn-primary btn-sm ny-cta" href="' + CTA_LINK + '">' + CTA_TEXT + '</a>';
    } else {
      box.innerHTML =
        '<div class="ny-label"><span class="ny-tree">🎄</span><span>Yangi yilgacha</span></div>' +
        '<div class="ny-time" role="timer">' +
        '<div class="ny-cell"><b data-u="d">00</b><small>kun</small></div><span class="ny-sep">:</span>' +
        '<div class="ny-cell"><b data-u="h">00</b><small>soat</small></div><span class="ny-sep">:</span>' +
        '<div class="ny-cell"><b data-u="m">00</b><small>daqiqa</small></div><span class="ny-sep">:</span>' +
        '<div class="ny-cell"><b data-u="s">00</b><small>soniya</small></div>' +
        '</div>' +
        '<a class="btn btn-primary btn-sm ny-cta" href="' + CTA_LINK + '">' + CTA_TEXT + '</a>';
    }

    const stats = $('.hero-stats', host);
    if (stats && stats.parentNode) stats.insertAdjacentElement('afterend', box);
    else host.appendChild(box);

    if (isNewYear) return;

    const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    const cells = {};
    $$('b[data-u]', box).forEach((b) => (cells[b.dataset.u] = b));
    const prev = {};
    const set = (k, v) => {
      const txt = String(v).padStart(2, '0');
      const el = cells[k];
      if (!el || prev[k] === txt) return;
      prev[k] = txt;
      el.textContent = txt;
      el.classList.remove('tick');
      void el.offsetWidth;
      el.classList.add('tick');
    };
    const tick = () => {
      let diff = Math.max(0, target - new Date());
      const days = Math.floor(diff / 864e5); diff -= days * 864e5;
      const hours = Math.floor(diff / 36e5); diff -= hours * 36e5;
      const mins = Math.floor(diff / 6e4); diff -= mins * 6e4;
      const secs = Math.floor(diff / 1e3);
      set('d', days); set('h', hours); set('m', mins); set('s', secs);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* =====================================================
     ISHGA TUSHIRISH
     ===================================================== */
  function init() {
    document.body.classList.add('winter');
    mountSnow();
    addCaps();
    addHats();
    mountCountdown();
    swapSled();
    setTimeout(swapSled, 50);

    /* app.js keyin qo'shgan kartalar va fun.js ning chanasi uchun */
    let pending = false;
    new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        addCaps();
        addHats();
        swapSled();
      });
    }).observe(document.body, { childList: true, subtree: true });

    if (!reduce) setInterval(twinkle, 850);
  }

  if (document.readyState === 'complete') init();
  else document.addEventListener('DOMContentLoaded', init);
})();