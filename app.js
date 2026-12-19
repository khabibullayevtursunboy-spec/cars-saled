let CARS = [];
window.__STATIC_CARS__ = [{"id":1,"name":"KHAUB S70","maker":"KHABIBULLAYEV-AUTO","price":789000000,"currency":"so'm","year":2026,"country":"O'zbekiston","category":"sotuvda","note":"","image":"./public/cars/khauv-m2.jpg","remaining_count":1,"total_count":1,"sold_count":0},{"id":2,"name":"ZINNER S1","maker":"KHABIBULLAYEV-AUTO","price":890000000,"currency":"so'm","year":2024,"country":"O'zbekiston","category":"sotuvda","note":"","image":"./public/cars/zinner-s1.jpg","remaining_count":1,"total_count":1,"sold_count":0},{"id":3,"name":"LEXUS LX 600","maker":"KHABIBULLAYEV-AUTO","price":1900000000,"currency":"so'm","year":2025,"country":"O'zbekiston","category":"vip","note":"VIP class","image":"./public/cars/lexus-lx600.jpg","remaining_count":1,"total_count":1,"sold_count":0},{"id":4,"name":"TOYOTA ALPHARD","maker":"KHABIBULLAYEV-AUTO","price":995000000,"currency":"so'm","year":2023,"country":"O'zbekiston","category":"vip","note":"Jami 10 ta, 8 ta sotilgan","image":"./public/cars/alfard.jpg","remaining_count":2,"total_count":10,"sold_count":8},{"id":5,"name":"MALIBU XL","maker":"KHABIBULLAYEV-AUTO","price":580000000,"currency":"so'm","year":2021,"country":"O'zbekiston","category":"vip","note":"Qizil rang, jami 22 ta","image":"./public/cars/malibu-xl.jpg","remaining_count":2,"total_count":22,"sold_count":20},{"id":6,"name":"MODEL BNM","maker":"KHABIBULLAYEV-AUTO","price":290000000,"currency":"so'm","year":2024,"country":"O'zbekiston","category":"qishloq","note":"Shahar va qishloq yo'llari uchun qulay","image":"./public/cars/bnm.jpg","remaining_count":28,"total_count":28,"sold_count":0},{"id":7,"name":"NEXIA 3","maker":"KHABIBULLAYEV-AUTO","price":140000000,"currency":"so'm","year":2022,"country":"O'zbekiston","category":"qishloq","note":"Oq/kumush rang, jami 50 ta (30 ta sotilgan)","image":"./public/cars/nexia-3.jpg","remaining_count":20,"total_count":50,"sold_count":30},{"id":8,"name":"TRACKER","maker":"KHABIBULLAYEV-AUTO","price":290000000,"currency":"so'm","year":2024,"country":"O'zbekiston","category":"qishloq","note":"Oq rang, jami 5 ta â€” hozircha qolmagan","image":"./public/cars/tracker.jpg","remaining_count":0,"total_count":5,"sold_count":5},{"id":9,"name":"VOLKSWAGEN TOUAREG","maker":"KHABIBULLAYEV-AUTO","price":660000000,"currency":"so'm","year":2020,"country":"O'zbekiston","category":"qishloq","note":"Qishloq va shahar uchun qulay SUV","image":"./public/cars/volkswagen-touareg.jpg","remaining_count":3,"total_count":3,"sold_count":0},{"id":10,"name":"VISRO","maker":"KHABIBULLAYEV-AUTO","price":101000000,"currency":"so'm","year":2020,"country":"O'zbekiston","category":"qishloq","note":"Qishloq yo'llari uchun, comfort","image":"./public/cars/visro.jpg","remaining_count":1,"total_count":1,"sold_count":0},{"id":11,"name":"SONEQ","maker":"KHABIBULLAYEV-AUTO","price":79000000,"currency":"so'm","year":2005,"country":"O'zbekiston","category":"qishloq","note":"Eng arzon variant, qishloq yo'llari uchun mos","image":"./public/cars/soneq.jpg","remaining_count":1,"total_count":1,"sold_count":0},{"id":12,"name":"FERRARI F777","maker":"KHABIBULLAYEV-AUTO","price":null,"currency":"so'm","year":2026,"country":"O'zbekiston","category":"kolleksiya","note":"Sotilmaydi. Kolleksiyadagi eng chiroyli avtomobillardan biri","image":"./public/cars/ferrari-f777.jpg","remaining_count":0,"total_count":1,"sold_count":0},{"id":13,"name":"AUDI RS Q8","maker":"KHABIBULLAYEV-AUTO","price":1761000000,"currency":"so'm","year":2025,"country":"O'zbekiston","category":"vip","note":"Qizil rang, Germaniya. VIP class","image":"./public/cars/audi-rsq8.jpg","remaining_count":9,"total_count":14,"sold_count":5},{"id":14,"name":"BMW X7 M60i","maker":"KHABIBULLAYEV-AUTO","price":3068000000,"currency":"so'm","year":2025,"country":"O'zbekiston","category":"vip","note":"Kulrang, Germaniya. VIP class","image":"./public/cars/bmw-x7.jpg","remaining_count":10,"total_count":23,"sold_count":13},{"id":15,"name":"MERCEDES-BENZ G63 AMG","maker":"KHABIBULLAYEV-AUTO","price":3158000000,"currency":"so'm","year":2022,"country":"O'zbekiston","category":"vip","note":"Ko'k rang, Germaniya. VIP class","image":"./public/cars/mercedes-g63.jpg","remaining_count":8,"total_count":23,"sold_count":15},{"id":16,"name":"PORSCHE CAYENNE TURBO","maker":"KHABIBULLAYEV-AUTO","price":2671000000,"currency":"so'm","year":2022,"country":"O'zbekiston","category":"vip","note":"Qora rang, Germaniya. VIP class","image":"./public/cars/porsche-cayenne.jpg","remaining_count":14,"total_count":17,"sold_count":3},{"id":17,"name":"RANGE ROVER AUTOBIOGRAPHY","maker":"KHABIBULLAYEV-AUTO","price":1778000000,"currency":"so'm","year":2025,"country":"O'zbekiston","category":"vip","note":"Kulrang, Buyuk Britaniya. VIP class","image":"./public/cars/range-rover.webp","remaining_count":2,"total_count":16,"sold_count":14}];
const FALLBACK_CARS = [
  { id:"khaub-s70", name:"KHAUB S70", maker:"KHABIBULLAYEV-AUTO", price:789000000, currency:"so'm", year:2026, country:"O'zbekiston", status:"Yangi", category:"sotuvda", categoryLabel:"Sotuvda", tag:"YANGI", image:"./public/cars/khauv-m2.jpg", available:"Sotuvda", note:"" }
];
function normalizeCar(c){
  const cat = c.category || 'sotuvda';
  const labels = {sotuvda:'Sotuvda', vip:'VIP', qishloq:"Qishloq uchun", kolleksiya:'Kolleksiya'};
  const tags = {sotuvda:(c.year>=2025?'YANGI':'SOTUVDA'), vip:'VIP CLASS', qishloq:'QISHLOQ UCHUN', kolleksiya:'SOTILMAYDI'};
  const rem = c.remaining_count ?? c.remaining ?? null;
  let available = 'Mavjud';
  if (cat === 'kolleksiya') available = 'Kolleksiya';
  else if (rem !== null && rem !== undefined) available = rem > 0 ? (rem + ' ta qoldi') : "Sotib bo'lingan";
  return {
    id: c.id,
    name: c.name,
    maker: c.maker || 'KHABIBULLAYEV-AUTO',
    price: c.price === undefined ? null : c.price,
    currency: c.currency || "so'm",
    year: c.year || 2024,
    country: c.country || "O'zbekiston",
    status: c.status || '',
    category: cat,
    categoryLabel: labels[cat] || 'Sotuvda',
    tag: c.tag || tags[cat] || 'MAVJUD',
    image: c.image || '',
    available,
    note: c.note || '',
    remaining_count: rem
  };
}
async function loadCarsFromApi(){
  try {
    const res = await fetch('/api/cars');
    const d = await res.json();
    if (d && Array.isArray(d.cars) && d.cars.length) { CARS = d.cars.map(normalizeCar); return; }
  } catch(e) { /* static preview fallback */ }
  // fallback: keep existing static list if backend not running
  CARS = (window.__STATIC_CARS__ && window.__STATIC_CARS__.length ? window.__STATIC_CARS__ : FALLBACK_CARS).map(normalizeCar);
}

function formatPrice(n) {
  if (n === null || n === undefined) return "Sotilmaydi";
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function escapeHtml(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}

function renderCars(filter) {
  const grid = document.getElementById('carsGrid');
  if (!grid) return;
  const items = filter === 'all' ? CARS : CARS.filter(c => c.category === filter);
  grid.innerHTML = items.map((car, i) => {
    const priceHtml = car.price
      ? `<span class="car-price-value">${formatPrice(car.price)}</span><span class="car-price-currency">${car.currency}</span>`
      : `<span class="car-price-value car-price-na">KOLLEKSIYA</span><span class="car-price-currency">sotilmaydi</span>`;
    const cta = car.category === 'kolleksiya'
      ? `<button class="btn btn-ghost btn-block" data-car="${car.id}">Batafsil ko'rish</button>`
      : `<a class="btn btn-primary btn-block" href="#contact" data-interest="${escapeHtml(car.name)}">Sotib olish / So'rov</a>`;
    return `
      <article class="car-card" data-category="${car.category}" style="animation:cardIn .55s cubic-bezier(.2,.8,.2,1) ${i * 0.05}s both">
        <div class="car-media">
          <img src="${car.image}" alt="${escapeHtml(car.name)}" loading="lazy" />
          <div class="car-media-overlay"></div>
          <div class="car-badges">
            <span class="pill pill-gold">${escapeHtml(car.tag)}</span>
            <span class="pill pill-glass">${car.year}</span>
          </div>
          <button class="quick-view" data-car="${car.id}" aria-label="Tez ko'rish">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.5"/><path d="m16 16 4.2 4.2M11 8v6M8 11h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            Tez ko'rish
          </button>
        </div>
        <div class="car-body">
          <div class="car-top">
            <div>
              <p class="car-maker">${escapeHtml(car.maker)}</p>
              <h3 class="car-name">${escapeHtml(car.name)}</h3>
            </div>
            <div class="car-price">${priceHtml}</div>
          </div>
          <div class="car-specs">
            <div class="spec"><span class="spec-label">Yil</span><span class="spec-value">${car.year}</span></div>
            <div class="spec"><span class="spec-label">Holat</span><span class="spec-value">${escapeHtml(car.available)}</span></div>
            <div class="spec"><span class="spec-label">Mamlakat</span><span class="spec-value">${escapeHtml(car.country)}</span></div>
          </div>
          ${car.note ? `<p class="car-note">${escapeHtml(car.note)}</p>` : ``}
          <div class="car-actions">
            ${cta}
            ${car.category !== 'kolleksiya' ? `
            <a class="icon-action" href="tel:+998901234567" aria-label="Qo'ng'iroq qilish">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" stroke="currentColor" stroke-width="1.5"/></svg>
            </a>` : ``}
          </div>
        </div>
      </article>`;
  }).join('');

  grid.querySelectorAll('[data-interest]').forEach((el) => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-interest');
      const carSelect = document.getElementById('carSelect');
      if (carSelect && val) carSelect.value = val;
    });
  });
  grid.querySelectorAll('[data-car]').forEach((btn) => {
    btn.addEventListener('click', () => window.openModal(btn.getAttribute('data-car')));
  });
  if (window.attachLiquidEffect) window.attachLiquidEffect(grid);
}

(() => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const filterTabs = document.getElementById('filterTabs');
  const leadForm = document.getElementById('leadForm');
  const formNote = document.getElementById('formNote');
  const carSelect = document.getElementById('carSelect');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Liquid / water click effect
  function attachLiquidEffect(root) {
    const targets = (root || document).querySelectorAll('.btn, .icon-action, .filter-tab, .circle-btn, .quick-view, .modal-close, .mobile-call');
    targets.forEach((btn) => {
      if (btn.dataset.liquidBound) return;
      btn.dataset.liquidBound = '1';
      btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const size = Math.max(rect.width, rect.height) * 2.2;
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = size + 'px'; ripple.style.height = size + 'px';
        ripple.style.left = x + 'px'; ripple.style.top = y + 'px';
        btn.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());

        const drops = 5 + Math.floor(Math.random() * 4);
        for (let i = 0; i < drops; i++) {
          const d = document.createElement('span');
          d.className = 'droplet';
          d.style.left = x + 'px'; d.style.top = y + 'px';
          d.style.setProperty('--dx', ((Math.random() - 0.5) * 50).toFixed(1) + 'px');
          d.style.setProperty('--dy', (30 + Math.random() * 42).toFixed(1) + 'px');
          d.style.width = (7 + Math.random() * 6).toFixed(1) + 'px';
          d.style.height = (10 + Math.random() * 8).toFixed(1) + 'px';
          d.style.animationDelay = (Math.random() * 0.06).toFixed(2) + 's';
          btn.appendChild(d);
          d.addEventListener('animationend', () => d.remove());
        }
        if (y > rect.height * 0.30) {
          const splash = document.createElement('span');
          splash.className = 'splash';
          splash.style.setProperty('--x', x + 'px');
          for (let i = 0; i < 4; i++) {
            const p = document.createElement('i');
            p.style.setProperty('--sx', ((Math.random() - 0.5) * 28).toFixed(1) + 'px');
            p.style.setProperty('--sy', (-6 - Math.random() * 18).toFixed(1) + 'px');
            splash.appendChild(p);
          }
          btn.appendChild(splash);
          setTimeout(() => splash.remove(), 800);
        }
      });
    });
  }
  window.attachLiquidEffect = attachLiquidEffect;
  attachLiquidEffect(document);

  const onScroll = () => { if (header) header.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('click', (e) => {
      if (!mainNav.classList.contains('open')) return;
      if (header && !header.contains(e.target)) { mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  const countEl = document.getElementById('carsCount');
  let activeFilter = 'all';
  async function refreshCars(){
    await loadCarsFromApi();
    renderCars(activeFilter);
    if (countEl) countEl.textContent = (activeFilter === 'all' ? CARS.length : CARS.filter(c=>c.category===activeFilter).length) + " ta mashina";
    // fill select
    if (carSelect) {
      const current = carSelect.value;
      const opts = ['<option value="">Tanlang (ixtiyoriy)</option>']
        .concat(CARS.filter(c=>c.category!=='kolleksiya').map(c=>`<option value="${escapeHtml(c.name)}" data-id="${c.id}">${escapeHtml(c.name)} — ${c.year}</option>`))
        .concat(['<option value="Boshqa">Boshqa model</option>']);
      carSelect.innerHTML = opts.join('');
      if (current) carSelect.value = current;
    }
  }
  refreshCars();

  if (filterTabs) {
    const tabs = Array.from(filterTabs.querySelectorAll('.filter-tab'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFilter = tab.getAttribute('data-filter') || 'all';
        tabs.forEach((t) => t.classList.toggle('active', t === tab));
        renderCars(activeFilter);
        if (countEl) countEl.textContent = (activeFilter === 'all' ? CARS.length : CARS.filter(c=>c.category===activeFilter).length) + " ta mashina";
      });
    });
  }

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(leadForm);
      const first_name = String(fd.get('first_name')||'').trim();
      const last_name = String(fd.get('last_name')||'').trim();
      const age = Number(fd.get('age'));
      const address = String(fd.get('address')||'').trim();
      const carName = String(fd.get('car')||'').trim();
      const car = CARS.find(c => c.name === carName && c.category !== 'kolleksiya');
      if (!first_name || !last_name || !address || !age) {
        if (formNote) { formNote.textContent = "Iltimos, ism, familiya, yosh va manzilni to'ldiring."; formNote.className = 'form-note error'; }
        return;
      }
      if (!car) {
        if (formNote) { formNote.textContent = "Iltimos, ro'yxatdan mashinani tanlang."; formNote.className = 'form-note error'; }
        return;
      }
      if (formNote) { formNote.textContent = "Yuborilmoqda..."; formNote.className = 'form-note'; }
      try {
        const res = await fetch('/api/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ car_id: car.id, first_name, last_name, age, address }) });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Xatolik');
        if (formNote) {
          formNote.innerHTML = "Buyurtma qabul qilindi! Sizning 5 xonali kodingiz: <strong style='color:#f3deab;font-size:20px;letter-spacing:2px'>" + escapeHtml(data.code5) + "</strong><br>Shu kodni olib avtosalonga keling.";
          formNote.className = 'form-note success';
        }
        leadForm.reset();
      } catch (err) {
        if (formNote) { formNote.textContent = (err.message || "Xatolik yuz berdi.") + " (Server ishga tushganini tekshiring: npm start)"; formNote.className = 'form-note error'; }
      }
    });
  }
  // Modal
  const modal = document.getElementById('carModal');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalCta = document.getElementById('modalCta');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalNote = document.getElementById('modalNote');

  window.openModal = function(id) {
    const car = CARS.find(c => c.id === id);
    if (!car || !modal) return;
    modalImg.src = car.image; modalImg.alt = car.name;
    modalTag.textContent = car.tag + ' • ' + car.year;
    modalTitle.textContent = car.name;
    modalPrice.innerHTML = car.price ? (formatPrice(car.price) + " <small>so'm</small>") : '<span style="font-size:28px">SOTILMAYDI</span>';
    modalSpecs.innerHTML = [['Yil', car.year],['Holat', car.available],['Kompaniya', car.maker],['Mamlakat', car.country],['Kategoriya', car.categoryLabel]]
      .map(([k,v]) => `<div class="modal-spec"><span class="spec-label">${k}</span><span class="spec-value">${escapeHtml(v)}</span></div>`).join('');
    if (modalNote) { modalNote.textContent = car.note || ''; modalNote.style.display = car.note ? 'block' : 'none'; }
    if (modalCta) {
      if (car.category === 'kolleksiya') { modalCta.style.display = 'none'; }
      else {
        modalCta.style.display = '';
        modalCta.onclick = (e) => { e.preventDefault(); const sel = document.getElementById('carSelect'); if (sel) sel.value = car.name; closeModal(); document.getElementById('contact').scrollIntoView({behavior:'smooth'}); };
      }
    }
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  };
  function closeModal(){ if(!modal) return; modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  window.closeModal = closeModal;
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
})();




(() => {
  const marquee1 = document.getElementById('marqueeTrack1');
  const marquee2 = document.getElementById('marqueeTrack2');
  const posterGrid = document.getElementById('posterGrid');
  if (!marquee1 && !posterGrid) return;

  const imgs = Array.from({length: 23}, (_, i) => './public/kartochkalar/k' + (i + 1) + '.jpg');

  function posterCard(src, alt) {
    return `<div class="poster"><img src="${src}" alt="${alt}" loading="lazy" /></div>`;
  }

  if (marquee1) {
    const half = imgs.slice(0, 12);
    const html = half.map((s, i) => posterCard(s, 'Mashina ' + (i+1))).join('');
    marquee1.innerHTML = html + html; // duplicate for seamless loop
  }
  if (marquee2) {
    const half = imgs.slice(12).concat(imgs.slice(0, 4));
    const html = half.map((s, i) => posterCard(s, 'Mashina ' + (i+1))).join('');
    marquee2.innerHTML = html + html;
  }
  if (posterGrid) {
    posterGrid.innerHTML = imgs.map((s, i) => `<div class="gcard"><img src="${s}" alt="Mashina ${i+1}" loading="lazy"></div>`).join('');
  }

  // Animated showcase rotation (only on pages that still have showcase cards)
  const main = document.getElementById('showcaseMain');
  const mini1 = document.getElementById('showcaseMini1');
  const mini2 = document.getElementById('showcaseMini2');
  const heroBg = document.getElementById('homeHeroBg');
  const pool = imgs.slice();
  let idx = 0;
  function swap(el, src) {
    if (!el) return;
    const card = el.closest('.showcase-card') || el.parentElement;
    if (!card) return;
    card.classList.add('fading');
    setTimeout(() => {
      el.src = src;
      el.onload = () => card.classList.remove('fading');
      setTimeout(() => card.classList.remove('fading'), 300);
    }, 350);
  }
  if (main || mini1 || mini2) {
    setInterval(() => {
      idx = (idx + 1) % pool.length;
      swap(main, pool[idx % pool.length]);
      swap(mini1, pool[(idx + 5) % pool.length]);
      swap(mini2, pool[(idx + 11) % pool.length]);
    }, 3200);
  }
  if (heroBg) {
    let b = 0;
    const bgPool = [pool[0], pool[3], pool[5], pool[9], pool[1]].filter(Boolean);
    setInterval(() => {
      b = (b + 1) % bgPool.length;
      heroBg.style.transition = 'opacity .8s ease';
      heroBg.style.opacity = '0.15';
      setTimeout(() => { heroBg.src = bgPool[b]; heroBg.style.opacity = ''; }, 500);
    }, 5000);
  }
})();





