/* =====================================================
   fun.js — kulgili animatsiyalar (style.css bilan birga)
   HTML ning </body> dan oldin qo'shing:
   <script src="fun.js" defer></script>
   ===================================================== */
(() => {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const EMOJIS = ['🚗', '💨', '✨', '🔥', '😎', '💥', '🏎️', '💸', '🚀', '⭐'];
  const TOASTS = [
    'Vrrrrum! 🏎️💨',
    'Gaz bosdingiz! 🚀',
    'Bu mashinani olsangiz, qo\'shnilar rashk qiladi 😎',
    'Narxni so\'rashdan oldin o\'tirib oling 😂',
    'Benzin hisobini hozircha o\'ylamang 😅',
    'Siz juda zo\'r tanlov qildingiz! ✨',
    'Beep beep! Yo\'l bering! 🚗',
    'Orzu qilish bepul, haydash esa... 😏'
  ];

  /* ---------- harflarga bo'lish ---------- */
  function splitLetters(el) {
    if (!el || el.dataset.fxDone) return;
    el.dataset.fxDone = '1';
    el.setAttribute('aria-label', el.textContent.trim());
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(' '));
              return;
            }
            const w = document.createElement('span');
            w.className = 'w';
            w.setAttribute('aria-hidden', 'true');
            [...part].forEach((ch) => {
              const s = document.createElement('span');
              s.className = 'ch';
              s.textContent = ch;
              s.style.setProperty('--i', i++);
              w.appendChild(s);
            });
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          walk(n);
        }
      });
    };
    walk(el);
    el.classList.add('fx-split');
  }

  /* ---------- konfetti ---------- */
  function burst(x, y, n = 10) {
    if (reduce) return;
    for (let k = 0; k < n; k++) {
      const b = document.createElement('span');
      b.className = 'fx-bit';
      b.textContent = pick(window.FX_EMOJIS || EMOJIS);
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      const ang = rand(0, Math.PI * 2);
      const dist = rand(60, 150);
      b.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      b.style.setProperty('--dy', Math.sin(ang) * dist - 40 + 'px');
      b.style.setProperty('--rot', rand(-360, 360) + 'deg');
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 1000);
    }
  }

  /* ---------- toast ---------- */
  function toast(msg) {
    $$('.fx-toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'fx-toast';
    t.textContent = msg;
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }

  /* ---------- mashina yomg'iri ---------- */
  function carRain() {
    if (reduce) return;
    for (let k = 0; k < 36; k++) {
      const c = document.createElement('span');
      c.className = 'fx-rain';
      c.textContent = pick(['🚗', '🏎️', '🚙', '🚕', '💸', '✨']);
      c.style.left = rand(0, 100) + 'vw';
      c.style.setProperty('--rot', rand(-540, 540) + 'deg');
      const dur = rand(1.6, 3.2);
      c.style.animationDuration = dur + 's';
      c.style.animationDelay = rand(0, 1.2) + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), (dur + 1.5) * 1000);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    /* 1) sarlavha harflari */
    const heroLines = $$('.hero-title-line');
    const heroTitles = heroLines.length ? heroLines : $$('.hero-title');
    let base = 250;
    heroTitles.forEach((el) => {
      splitLetters(el);
      el.style.setProperty('--base', base + 'ms');
      base += 350;
      setTimeout(() => el.classList.add('fx-in'), 60);
    });

    const sectionTitles = $$('.section-title');
    sectionTitles.forEach(splitLetters);

    /* 2) skroll bilan chiqish */
    const targets = $$(
      '.section-title, .section-lead, .trust-item, .feature, .step, .contact-card, .form-wrap, .home-cta-box, .why-promise, .poster-grid .gcard'
    );
    const kinds = ['fx-a', 'fx-b', 'fx-c', 'fx-d'];
    targets.forEach((el, idx) => {
      if (el.classList.contains('fx-split')) return; // harf animatsiyasi o'zi bor
      if (el.closest('.reveal')) return;
      el.classList.add('fx-pre', kinds[idx % kinds.length]);
      el.style.setProperty('--d', (idx % 4) * 0.08 + 's');
    });

    const watch = $$('.fx-pre, .section-title.fx-split');
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('fx-in');
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
      );
      watch.forEach((el) => io.observe(el));
    } else {
      watch.forEach((el) => el.classList.add('fx-in'));
    }

    /* 3) tepadagi yo'l va mashina */
    const road = document.createElement('div');
    road.className = 'fx-road';
    road.innerHTML =
      '<div class="fx-road-fill"></div><div class="fx-car"><span class="fx-smoke">💨</span><span class="fx-car-body">🚗</span></div>';
    document.body.appendChild(road);
    const fill = road.querySelector('.fx-road-fill');
    const car = road.querySelector('.fx-car');
    let stopT;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      fill.style.width = p * 100 + '%';
      car.style.left = p * 100 + '%';
      car.classList.add('moving');
      clearTimeout(stopT);
      stopT = setTimeout(() => car.classList.remove('moving'), 160);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* 4) bosilganda konfetti */
    document.addEventListener('click', (e) => {
      const t = e.target.closest('.btn, .icon-action, .circle-btn, .filter-tab, .quick-view, .brand-mark');
      if (!t) return;
      burst(e.clientX, e.clientY, t.matches('.filter-tab') ? 6 : 11);
      if (t.matches('.icon-action, .circle-btn') && Math.random() < 0.5) toast(pick(window.FX_TOASTS || TOASTS));
    });

    /* 5) logoni 5 marta bossangiz — mashina yomg'iri */
    let brandClicks = 0;
    let brandT;
    $$('.brand').forEach((b) =>
      b.addEventListener('click', () => {
        brandClicks++;
        clearTimeout(brandT);
        brandT = setTimeout(() => (brandClicks = 0), 1500);
        if (brandClicks >= 5) {
          brandClicks = 0;
          if (window.winterBlizzard) {
            toast('Qor bo\'roni! 🌨️❄️');
            window.winterBlizzard();
          } else {
            toast('Mashina yomg\'iri! 🌧️🚗');
            carRain();
          }
        } else if (brandClicks === 1) {
          toast(pick(window.FX_TOASTS || TOASTS));
        }
      })
    );

    if (fine && !reduce) {
      /* 6) kursor ortidan uchqunlar */
      let last = 0;
      addEventListener('mousemove', (e) => {
        const now = performance.now();
        if (now - last < 55) return;
        last = now;
        const s = document.createElement('span');
        s.className = 'fx-spark';
        s.textContent = pick(['✨', '⭐', '·', '✦']);
        s.style.left = e.clientX + rand(-6, 6) + 'px';
        s.style.top = e.clientY + rand(-6, 6) + 'px';
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 800);
      }, { passive: true });

      /* 7) kartalarda kursorga ergashuvchi yorug'lik */
      document.addEventListener('mousemove', (e) => {
        const c = e.target.closest('.car-card, .feature, .contact-card, .hero-card');
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', e.clientX - r.left + 'px');
        c.style.setProperty('--my', e.clientY - r.top + 'px');
      }, { passive: true });

      /* 8) magnitli tugmalar */
      document.addEventListener('mousemove', (e) => {
        const b = e.target.closest('.btn');
        if (!b) return;
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        b.style.translate = dx * 0.18 + 'px ' + dy * 0.28 + 'px';
      }, { passive: true });
      document.addEventListener('mouseout', (e) => {
        const b = e.target.closest && e.target.closest('.btn');
        if (b && !b.contains(e.relatedTarget)) b.style.translate = '';
      });
    }
  });
})();