(() => {
  const $ = (id) => document.getElementById(id);
  const loginView = $('loginView');
  const appView = $('appView');
  const loginForm = $('loginForm');
  const loginMsg = $('loginMsg');
  const logoutBtn = $('logoutBtn');

  async function api(url, opts = {}) {
    const res = await fetch(url, { headers: { ...(opts.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...(opts.headers||{}) }, ...opts });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Xatolik');
    return data;
  }

  function showApp(yes) {
    loginView.classList.toggle('hidden', yes);
    appView.classList.toggle('hidden', !yes);
    logoutBtn.classList.toggle('hidden', !yes);
  }

  async function checkAuth() {
    try { const d = await api('/api/admin/me'); showApp(!!d.ok); if (d.ok) initApp(); } catch { showApp(false); }
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginMsg.textContent = 'Tekshirilmoqda...';
    try {
      const fd = new FormData(loginForm);
      await api('/api/admin/login', { method:'POST', body: JSON.stringify({ password: fd.get('password') }) });
      loginMsg.textContent = '';
      showApp(true); initApp();
    } catch (err) { loginMsg.textContent = err.message; }
  });

  logoutBtn.addEventListener('click', async () => { await api('/api/admin/logout', {method:'POST'}); showApp(false); });

  // tabs
  const tabOrders = $('tabOrders');
  const tabCars = $('tabCars');
  const ordersView = $('ordersView');
  const carsView = $('carsView');
  tabOrders.addEventListener('click', () => { ordersView.classList.remove('hidden'); carsView.classList.add('hidden'); tabOrders.className='btn btn-primary btn-sm'; tabCars.className='btn btn-ghost btn-sm'; });
  tabCars.addEventListener('click', () => { carsView.classList.remove('hidden'); ordersView.classList.add('hidden'); tabCars.className='btn btn-primary btn-sm'; tabOrders.className='btn btn-ghost btn-sm'; loadCars(); });

  // orders
  const ordersList = $('ordersList');
  const orderSearch = $('orderSearch');
  const refreshOrders = $('refreshOrders');
  const statsBox = $('statsBox');

  function fmtPrice(n){ return n==null ? '—' : Number(n).toLocaleString('ru-RU').replace(/,/g,' ') + " so'm"; }
  function esc(s){ return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  async function loadOrders() {
    ordersList.innerHTML = '<p class="muted">Yuklanmoqda...</p>';
    const q = orderSearch.value.trim();
    const d = await api('/api/admin/orders' + (q ? ('?q=' + encodeURIComponent(q)) : ''));
    renderOrders(d.orders || []);
    renderStats(d.orders || []);
  }
  function renderStats(orders){
    const total = orders.length;
    const yangi = orders.filter(o=>o.status==='yangi').length;
    const done = orders.filter(o=>o.status==='topshirildi' || o.status==='yakunlandi').length;
    statsBox.innerHTML = `Jami: <strong style="color:#f3eee5">${total}</strong><br>Yangi: <strong style="color:#f3deab">${yangi}</strong><br>Topshirildi: <strong style="color:#bfe9ca">${done}</strong>`;
  }
  function renderOrders(orders){
    if (!orders.length) { ordersList.innerHTML = '<p class="muted">Buyurtmalar yo\'q.</p>'; return; }
    ordersList.innerHTML = orders.map(o => `
      <div class="order">
        <div class="order-top">
          <div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <span class="code">#${esc(o.code5)}</span>
              <span class="badge ${o.status==='yangi'?'new':'done'}">${esc(o.status || 'yangi')}</span>
            </div>
            <div class="muted" style="margin-top:6px">${esc(o.created_at || '')}</div>
          </div>
          <div style="text-align:right">
            <div style="font-weight:700;color:#f3eee5">${esc(o.car_name)}</div>
            <div class="muted">${fmtPrice(o.car_price)}</div>
          </div>
        </div>
        <div class="order-grid">
          <div class="kv"><span class="k">Ism</span><span class="v">${esc(o.first_name)}</span></div>
          <div class="kv"><span class="k">Familiya</span><span class="v">${esc(o.last_name)}</span></div>
          <div class="kv"><span class="k">Yosh</span><span class="v">${esc(o.age)}</span></div>
          <div class="kv"><span class="k">Manzil</span><span class="v">${esc(o.address)}</span></div>
        </div>
        <div class="order-actions">
          <button class="btn btn-primary small-btn" data-done="${o.id}" ${o.status==='topshirildi'?'disabled':''}>Topshirildi deb belgilash</button>
          <button class="btn btn-ghost small-btn" data-new="${o.id}">Yangi holatga qaytarish</button>
        </div>
      </div>`).join('');
    ordersList.querySelectorAll('[data-done]').forEach(btn => btn.addEventListener('click', () => setStatus(btn.dataset.done, 'topshirildi')));
    ordersList.querySelectorAll('[data-new]').forEach(btn => btn.addEventListener('click', () => setStatus(btn.dataset.new, 'yangi')));
  }
  async function setStatus(id, status){
    await api('/api/admin/orders/'+id, { method:'PUT', body: JSON.stringify({status}) });
    loadOrders();
  }
  refreshOrders.addEventListener('click', loadOrders);
  orderSearch.addEventListener('input', () => { clearTimeout(window.__os); window.__os = setTimeout(loadOrders, 300); });

  // code lookup
  $('codeForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = new FormData(e.target).get('code').trim();
    const box = $('codeResult');
    if (!/^\d{5}$/.test(code)) { box.innerHTML = '<span class="notice err">5 xonali kod kiriting.</span>'; return; }
    box.innerHTML = '<span class="muted">Qidirilmoqda...</span>';
    try {
      const d = await api('/api/admin/orders/find?code=' + encodeURIComponent(code));
      const o = d.order;
      box.innerHTML = `
        <div class="order" style="margin-top:6px">
          <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div><div class="code">#${esc(o.code5)}</div><div class="muted">Buyurtma topildi</div></div>
            <span class="badge ${o.status==='yangi'?'new':'done'}">${esc(o.status)}</span>
          </div>
          <div class="order-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:12px">
            <div class="kv"><span class="k">Mijoz</span><span class="v">${esc(o.first_name)} ${esc(o.last_name)} (${esc(o.age)} yosh)</span></div>
            <div class="kv"><span class="k">Manzil</span><span class="v">${esc(o.address)}</span></div>
            <div class="kv"><span class="k">Mashina</span><span class="v">${esc(o.car_name)} (${esc(o.car_year)})</span></div>
            <div class="kv"><span class="k">Narxi</span><span class="v">${fmtPrice(o.car_price)}</span></div>
          </div>
          <div class="order-actions">
            <button class="btn btn-primary small-btn" id="codeDone">Topshirildi</button>
          </div>
        </div>`;
      const b = document.getElementById('codeDone');
      if (b) b.addEventListener('click', async ()=>{ await setStatus(o.id,'topshirildi'); box.innerHTML='<span class="notice ok">Mijozga mashina topshirildi deb belgilandi.</span>'; loadOrders(); });
    } catch (err) {
      box.innerHTML = `<span class="notice err">${esc(err.message || 'Topilmadi')}</span>`;
    }
  });

  // cars
  const carForm = $('carForm');
  const carFormMsg = $('carFormMsg');
  const carsList = $('carsList');
  const totalCount = $('totalCount');
  const soldCount = $('soldCount');
  const remainingCount = $('remainingCount');

  function syncRemaining(){
    const t = Number(totalCount.value||0); const s = Number(soldCount.value||0);
    if (!remainingCount.dataset.touched) remainingCount.value = Math.max(0, t-s);
  }
  totalCount.addEventListener('input', syncRemaining);
  soldCount.addEventListener('input', syncRemaining);
  remainingCount.addEventListener('input', ()=> remainingCount.dataset.touched = '1');

  carForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    carFormMsg.textContent = 'Yuklanmoqda...';
    try {
      const fd = new FormData(carForm);
      await api('/api/admin/cars', { method:'POST', body: fd });
      carForm.reset(); remainingCount.dataset.touched = '';
      totalCount.value=1; soldCount.value=0; remainingCount.value=1;
      carFormMsg.innerHTML = '<span class="notice ok">Mashina qo‘shildi.</span>';
      loadCars();
    } catch (err) { carFormMsg.innerHTML = `<span class="notice err">${esc(err.message)}</span>`; }
  });

  async function loadCars(){
    carsList.innerHTML = '<p class="muted">Yuklanmoqda...</p>';
    const d = await api('/api/admin/cars');
    const cars = d.cars || [];
    if (!cars.length) { carsList.innerHTML = '<p class="muted">Mashina yo\'q.</p>'; return; }
    carsList.innerHTML = cars.map(c => `
      <div class="car-row">
        <img src="${esc(c.image || '')}" alt="" />
        <div>
          <h4>${esc(c.name)} <span class="muted">(${esc(c.year)})</span></h4>
          <p>${fmtPrice(c.price)} • ${esc(c.category)} • qoldi: ${esc(c.remaining_count)}/${esc(c.total_count)}</p>
        </div>
        <button class="btn btn-ghost small-btn danger" data-del="${c.id}">O'chirish</button>
      </div>`).join('');
    carsList.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', async () => {
      if (!confirm('Mashina o\'chirilsinmi?')) return;
      await api('/api/admin/cars/' + btn.dataset.del, { method:'DELETE' });
      loadCars();
    }));
  }
  $('refreshCars').addEventListener('click', loadCars);

  function initApp(){ loadOrders(); }
  checkAuth();
})();
