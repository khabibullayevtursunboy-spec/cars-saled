import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { db, seedCarsIfEmpty, makeCode5 } from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const sessions = new Map(); // token -> {created}

seedCarsIfEmpty();

function json(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}
function notFound(res) { json(res, 404, { error: 'Not found' }); }
function bad(res, msg) { json(res, 400, { error: msg }); }
function unauthorized(res) { json(res, 401, { error: 'Unauthorized' }); }

function parseCookies(req) {
  const h = req.headers.cookie || '';
  const out = {};
  h.split(';').forEach(p => { const i=p.indexOf('='); if(i>0) out[p.slice(0,i).trim()] = decodeURIComponent(p.slice(i+1).trim()); });
  return out;
}
function getToken(req) {
  const cookies = parseCookies(req);
  if (cookies.admin_token) return cookies.admin_token;
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7);
  return null;
}
function isAuthed(req) {
  const t = getToken(req);
  return t && sessions.has(t);
}
function requireAdmin(req, res) {
  if (!isAuthed(req)) { unauthorized(res); return false; }
  return true;
}

async function readBody(req, limit = 15 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limit) throw new Error('Payload too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
async function readJson(req) {
  const buf = await readBody(req, 2 * 1024 * 1024);
  if (!buf.length) return {};
  try { return JSON.parse(buf.toString('utf8')); } catch { throw new Error('Invalid JSON'); }
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return ({
    '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8',
    '.mjs':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8',
    '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml',
    '.gif':'image/gif', '.ico':'image/x-icon'
  })[ext] || 'application/octet-stream';
}

function serveFile(res, filePath) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) return false;
  const data = fs.readFileSync(filePath);
  res.writeHead(200, { 'Content-Type': contentType(filePath), 'Content-Length': data.length, 'Cache-Control': 'no-cache' });
  res.end(data);
  return true;
}

function safeName(name) {
  return String(name || 'file').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
}

function parseMultipart(req, buf) {
  const ct = req.headers['content-type'] || '';
  const m = ct.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  if (!m) throw new Error('No multipart boundary');
  const boundary = Buffer.from('--' + (m[1] || m[2]));
  const end = Buffer.from('--' + (m[1] || m[2]) + '--');
  const parts = [];
  let pos = 0;
  // find first boundary
  pos = buf.indexOf(boundary, pos);
  if (pos < 0) return { fields:{}, files:{} };
  pos += boundary.length;
  while (pos < buf.length) {
    if (buf.slice(pos, pos+2).toString() === '--') break;
    if (buf.slice(pos, pos+2).toString() === '\r\n') pos += 2;
    const headerEnd = buf.indexOf(Buffer.from('\r\n\r\n'), pos);
    if (headerEnd < 0) break;
    const headerText = buf.slice(pos, headerEnd).toString('utf8');
    const nextBoundary = buf.indexOf(boundary, headerEnd + 4);
    if (nextBoundary < 0) break;
    let dataEnd = nextBoundary - 2; // trim \r\n
    if (dataEnd < headerEnd + 4) dataEnd = headerEnd + 4;
    const data = buf.slice(headerEnd + 4, dataEnd);
    const nameMatch = headerText.match(/name="([^"]+)"/i);
    const fileMatch = headerText.match(/filename="([^"]*)"/i);
    const typeMatch = headerText.match(/content-type:\s*([^\r\n]+)/i);
    const name = nameMatch ? nameMatch[1] : '';
    if (fileMatch && fileMatch[1]) {
      parts.push({ kind:'file', name, filename:fileMatch[1], contentType: typeMatch?typeMatch[1].trim():'application/octet-stream', data });
    } else {
      parts.push({ kind:'field', name, value: data.toString('utf8') });
    }
    pos = nextBoundary + boundary.length;
    if (buf.slice(nextBoundary, nextBoundary + end.length).equals(end)) break;
  }
  const fields = {};
  const files = {};
  for (const p of parts) {
    if (p.kind === 'field') fields[p.name] = p.value;
    else files[p.name] = p;
  }
  return { fields, files };
}

function mapCar(row) {
  if (!row) return row;
  let image = row.image_path || '';
  // normalize stored path to web path
  image = image.replace(/\\/g,'/');
  if (image.startsWith('./public/')) image = '/' + image.slice('./public/'.length);
  if (image.startsWith('public/')) image = '/' + image.slice('public/'.length);
  if (!image.startsWith('/') && image) image = '/' + image;
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    year: row.year,
    total_count: row.total_count,
    sold_count: row.sold_count,
    remaining_count: row.remaining_count,
    image: image,
    category: row.category || 'sotuvda',
    note: row.note || '',
    created_at: row.created_at
  };
}

function handleApi(req, res, url) {
  // PUBLIC
  if (req.method === 'GET' && url.pathname === '/api/cars') {
    const rows = db.prepare(`SELECT * FROM cars ORDER BY 
      CASE category WHEN 'vip' THEN 1 WHEN 'sotuvda' THEN 2 WHEN 'qishloq' THEN 3 WHEN 'kolleksiya' THEN 4 ELSE 5 END, id DESC`).all();
    return json(res, 200, { cars: rows.map(mapCar) });
  }

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    return readJson(req).then(body => {
      const carId = Number(body.car_id);
      const first = String(body.first_name || '').trim();
      const last = String(body.last_name || '').trim();
      const age = Number(body.age);
      const address = String(body.address || '').trim();
      if (!carId || !first || !last || !address || !age || age < 16 || age > 100) {
        return bad(res, "Ma'lumotlar to'liq emas yoki noto'g'ri");
      }
      const car = db.prepare('SELECT * FROM cars WHERE id=?').get(carId);
      if (!car) return bad(res, 'Mashina topilmadi');
      if ((car.category || '') === 'kolleksiya') return bad(res, 'Bu mashina sotilmaydi (kolleksiya)');
      if (Number(car.remaining_count || 0) <= 0) return bad(res, 'Bu mashina hozir qolmagan');
      const code5 = makeCode5();
      db.prepare(`INSERT INTO orders (car_id, first_name, last_name, age, address, code5, status) VALUES (?,?,?,?,?,?, 'yangi')`)
        .run(carId, first, last, age, address, code5);
      const order = db.prepare('SELECT * FROM orders WHERE code5=?').get(code5);
      return json(res, 201, { ok: true, code5, order_id: order.id, message: "Buyurtma qabul qilindi. Shu kodni saqlang." });
    }).catch(e => bad(res, e.message));
  }

  // ADMIN AUTH
  if (req.method === 'POST' && url.pathname === '/api/admin/login') {
    return readJson(req).then(body => {
      const pass = String(body.password || '');
      if (pass !== ADMIN_PASSWORD) return unauthorized(res);
      const token = crypto.randomBytes(24).toString('hex');
      sessions.set(token, { created: Date.now() });
      res.setHeader('Set-Cookie', `admin_token=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${60*60*12}`);
      return json(res, 200, { ok: true, token });
    }).catch(e => bad(res, e.message));
  }
  if (req.method === 'POST' && url.pathname === '/api/admin/logout') {
    const t = getToken(req); if (t) sessions.delete(t);
    res.setHeader('Set-Cookie', 'admin_token=; HttpOnly; Path=/; Max-Age=0');
    return json(res, 200, { ok: true });
  }
  if (req.method === 'GET' && url.pathname === '/api/admin/me') {
    return json(res, 200, { ok: isAuthed(req) });
  }

  // ADMIN CARS
  if (url.pathname === '/api/admin/cars' && req.method === 'GET') {
    if (!requireAdmin(req,res)) return;
    const rows = db.prepare('SELECT * FROM cars ORDER BY id DESC').all();
    return json(res, 200, { cars: rows.map(mapCar) });
  }

  if (url.pathname === '/api/admin/cars' && req.method === 'POST') {
    if (!requireAdmin(req,res)) return;
    return readBody(req).then(buf => {
      const ct = req.headers['content-type'] || '';
      let fields = {}, file = null;
      if (ct.includes('multipart/form-data')) {
        const parsed = parseMultipart(req, buf);
        fields = parsed.fields; file = parsed.files.image || null;
      } else {
        fields = JSON.parse(buf.toString('utf8') || '{}');
      }
      const name = String(fields.name || '').trim();
      const price = fields.price === '' || fields.price == null ? null : Number(String(fields.price).replace(/\s/g,''));
      const year = Number(fields.year || 0) || null;
      const total = Number(fields.total_count || 0);
      const sold = Number(fields.sold_count || 0);
      const remaining = fields.remaining_count !== undefined && fields.remaining_count !== '' ? Number(fields.remaining_count) : Math.max(0, total - sold);
      const category = String(fields.category || 'sotuvda');
      const note = String(fields.note || '').trim();
      if (!name) return bad(res, 'Mashina nomi kerak');
      if (!year) return bad(res, 'Yil kerak');
      let imagePath = String(fields.image_path || '').trim();
      if (file && file.filename) {
        const ext = (path.extname(file.filename) || '.jpg').toLowerCase();
        const allowed = ['.jpg','.jpeg','.png','.webp'];
        if (!allowed.includes(ext)) return bad(res, 'Rasm formati noto‘g‘ri');
        const fname = `${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`;
        const dest = path.join(ROOT, 'public', 'cars', 'uploads', fname);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, file.data);
        imagePath = `/cars/uploads/${fname}`;
      }
      if (!imagePath) return bad(res, 'Rasm kerak');
      const info = db.prepare(`INSERT INTO cars (name,price,year,total_count,sold_count,remaining_count,image_path,category,note) VALUES (?,?,?,?,?,?,?,?,?)`)
        .run(name, price, year, total, sold, remaining, imagePath, category, note);
      const car = db.prepare('SELECT * FROM cars WHERE id=?').get(info.lastInsertRowid);
      return json(res, 201, { ok:true, car: mapCar(car) });
    }).catch(e => bad(res, e.message));
  }

  // ADMIN CAR UPDATE / DELETE
  const carIdMatch = url.pathname.match(/^\/api\/admin\/cars\/(\d+)$/);
  if (carIdMatch) {
    if (!requireAdmin(req,res)) return;
    const id = Number(carIdMatch[1]);
    if (req.method === 'DELETE') {
      db.prepare('DELETE FROM cars WHERE id=?').run(id);
      return json(res, 200, { ok:true });
    }
    if (req.method === 'PUT') {
      return readBody(req).then(buf => {
        const ct = req.headers['content-type'] || '';
        let fields = {}, file = null;
        if (ct.includes('multipart/form-data')) { const parsed = parseMultipart(req, buf); fields = parsed.fields; file = parsed.files.image || null; }
        else { fields = JSON.parse(buf.toString('utf8') || '{}'); }
        const existing = db.prepare('SELECT * FROM cars WHERE id=?').get(id);
        if (!existing) return notFound(res);
        const name = String(fields.name ?? existing.name).trim();
        const price = (fields.price === '' || fields.price == null) ? (fields.price === '' ? null : existing.price) : Number(String(fields.price).replace(/\s/g,''));
        const year = Number(fields.year ?? existing.year) || existing.year;
        const total = Number(fields.total_count ?? existing.total_count);
        const sold = Number(fields.sold_count ?? existing.sold_count);
        const remaining = fields.remaining_count !== undefined && fields.remaining_count !== '' ? Number(fields.remaining_count) : Math.max(0, total - sold);
        const category = String(fields.category ?? existing.category);
        const note = String(fields.note ?? existing.note ?? '').trim();
        let imagePath = existing.image_path;
        if (file && file.filename) {
          const ext = (path.extname(file.filename) || '.jpg').toLowerCase();
          const allowed = ['.jpg','.jpeg','.png','.webp'];
          if (!allowed.includes(ext)) return bad(res, 'Rasm formati noto‘g‘ri');
          const fname = `${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`;
          const dest = path.join(ROOT, 'public', 'cars', 'uploads', fname);
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.writeFileSync(dest, file.data);
          imagePath = `/cars/uploads/${fname}`;
        }
        db.prepare(`UPDATE cars SET name=?,price=?,year=?,total_count=?,sold_count=?,remaining_count=?,image_path=?,category=?,note=? WHERE id=?`)
          .run(name, price, year, total, sold, remaining, imagePath, category, note, id);
        const car = db.prepare('SELECT * FROM cars WHERE id=?').get(id);
        return json(res, 200, { ok:true, car: mapCar(car) });
      }).catch(e => bad(res, e.message));
    }
  }

  // ADMIN ORDERS
  if (url.pathname === '/api/admin/orders' && req.method === 'GET') {
    if (!requireAdmin(req,res)) return;
    const q = (url.searchParams.get('q') || '').trim();
    let rows;
    if (q) {
      rows = db.prepare(`SELECT o.*, c.name as car_name, c.price as car_price, c.image_path as car_image, c.year as car_year
        FROM orders o JOIN cars c ON c.id=o.car_id
        WHERE o.code5 LIKE ? OR o.first_name LIKE ? OR o.last_name LIKE ? OR c.name LIKE ?
        ORDER BY o.id DESC LIMIT 200`).all(`%${q}%`,`%${q}%`,`%${q}%`,`%${q}%`);
    } else {
      rows = db.prepare(`SELECT o.*, c.name as car_name, c.price as car_price, c.image_path as car_image, c.year as car_year
        FROM orders o JOIN cars c ON c.id=o.car_id ORDER BY o.id DESC LIMIT 200`).all();
    }
    rows = rows.map(r => ({...r, car_image: mapCar({image_path:r.car_image}).image }));
    return json(res, 200, { orders: rows });
  }

  if (url.pathname === '/api/admin/orders/find' && req.method === 'GET') {
    if (!requireAdmin(req,res)) return;
    const code = (url.searchParams.get('code') || '').trim();
    if (!/^\d{5}$/.test(code)) return bad(res, '5 xonali kod kiriting');
    const row = db.prepare(`SELECT o.*, c.name as car_name, c.price as car_price, c.image_path as car_image, c.year as car_year, c.remaining_count
      FROM orders o JOIN cars c ON c.id=o.car_id WHERE o.code5=?`).get(code);
    if (!row) return json(res, 404, { error: 'Topilmadi', order: null });
    row.car_image = mapCar({image_path:row.car_image}).image;
    return json(res, 200, { order: row });
  }

  const orderMatch = url.pathname.match(/^\/api\/admin\/orders\/(\d+)$/);
  if (orderMatch) {
    if (!requireAdmin(req,res)) return;
    const id = Number(orderMatch[1]);
    if (req.method === 'PUT') {
      return readJson(req).then(body => {
        const status = String(body.status || '').trim();
        const admin_note = String(body.admin_note ?? '').trim();
        const order = db.prepare('SELECT * FROM orders WHERE id=?').get(id);
        if (!order) return notFound(res);
        const prev = order.status;
        db.prepare('UPDATE orders SET status=?, admin_note=? WHERE id=?').run(status || order.status, admin_note, id);
        // if marking as completed (topshirildi) from not completed, increment sold/decrement remaining once
        if ((status === 'topshirildi' || status === 'yakunlandi') && prev !== 'topshirildi' && prev !== 'yakunlandi') {
          const car = db.prepare('SELECT * FROM cars WHERE id=?').get(order.car_id);
          if (car) {
            const rem = Math.max(0, Number(car.remaining_count||0) - 1);
            const sold = Number(car.sold_count||0) + 1;
            db.prepare('UPDATE cars SET remaining_count=?, sold_count=? WHERE id=?').run(rem, sold, car.id);
          }
        }
        const updated = db.prepare('SELECT * FROM orders WHERE id=?').get(id);
        return json(res, 200, { ok:true, order: updated });
      }).catch(e => bad(res, e.message));
    }
  }

  return notFound(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      return handleApi(req, res, url);
    }
    // static
    let reqPath = decodeURIComponent(url.pathname);
    if (reqPath === '/') reqPath = '/index.html';
    // prevent path traversal
    const fsPath = path.normalize(path.join(ROOT, reqPath));
    if (!fsPath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }

    if (serveFile(res, fsPath)) return;
    // fallback: try under /public (so /cars/x.jpg and /kartochkalar/x.jpg work)
    const clean = reqPath.replace(/^\/+/, '');
    const pubPath = path.normalize(path.join(ROOT, 'public', clean));
    if (pubPath.startsWith(ROOT) && serveFile(res, pubPath)) return;
    // also try direct public prefix mapping for /public/... already handled above
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  } catch (e) {
    console.error(e);
    json(res, 500, { error: 'Server error', detail: e.message });
  }
});

server.listen(PORT, () => {
  console.log(`KHABIBULLAYEV server running on http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});


