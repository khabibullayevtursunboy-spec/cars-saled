import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');
const dbPath = path.join(dataDir, 'app.db');
fs.mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec(`PRAGMA journal_mode = WAL;`);
db.exec(`
CREATE TABLE IF NOT EXISTS cars (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER,
  year INTEGER,
  total_count INTEGER DEFAULT 0,
  sold_count INTEGER DEFAULT 0,
  remaining_count INTEGER DEFAULT 0,
  image_path TEXT,
  category TEXT DEFAULT 'sotuvda',
  note TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  car_id INTEGER NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  age INTEGER,
  address TEXT NOT NULL,
  code5 TEXT NOT NULL UNIQUE,
  status TEXT DEFAULT 'yangi',
  admin_note TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY(car_id) REFERENCES cars(id)
);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`);

export function seedCarsIfEmpty() {
  const row = db.prepare('SELECT COUNT(*) as c FROM cars').get();
  if (row.c > 0) return;
  const cars = [
    ["KHAUB S70",789000000,2026,1,0,1,"./public/cars/khauv-m2.jpg","sotuvda",""],
    ["ZINNER S1",890000000,2024,1,0,1,"./public/cars/zinner-s1.jpg","sotuvda",""],
    ["LEXUS LX 600",1900000000,2025,1,0,1,"./public/cars/lexus-lx600.jpg","vip","VIP class"],
    ["TOYOTA ALPHARD",995000000,2023,10,8,2,"./public/cars/alfard.jpg","vip","Jami 10 ta, 8 ta sotilgan"],
    ["MALIBU XL",580000000,2021,22,20,2,"./public/cars/malibu-xl.jpg","vip","Qizil rang, jami 22 ta"],
    ["MODEL BNM",290000000,2024,28,0,28,"./public/cars/bnm.jpg","qishloq","Shahar va qishloq yo'llari uchun qulay"],
    ["NEXIA 3",140000000,2022,50,30,20,"./public/cars/nexia-3.jpg","qishloq","Oq/kumush rang, jami 50 ta (30 ta sotilgan)"],
    ["TRACKER",290000000,2024,5,5,0,"./public/cars/tracker.jpg","qishloq","Oq rang, jami 5 ta — hozircha qolmagan"],
    ["VOLKSWAGEN TOUAREG",660000000,2020,3,0,3,"./public/cars/volkswagen-touareg.jpg","qishloq","Qishloq va shahar uchun qulay SUV"],
    ["VISRO",101000000,2020,1,0,1,"./public/cars/visro.jpg","qishloq","Qishloq yo'llari uchun, comfort"],
    ["SONEQ",79000000,2005,1,0,1,"./public/cars/soneq.jpg","qishloq","Eng arzon variant, qishloq yo'llari uchun mos"],
    ["FERRARI F777",null,2026,1,0,0,"./public/cars/ferrari-f777.jpg","kolleksiya","Sotilmaydi. Kolleksiyadagi eng chiroyli avtomobillardan biri"]
  ];
  const stmt = db.prepare(`INSERT INTO cars (name,price,year,total_count,sold_count,remaining_count,image_path,category,note) VALUES (?,?,?,?,?,?,?,?,?)`);
  db.exec('BEGIN');
  for (const c of cars) stmt.run(...c);
  db.exec('COMMIT');
}

export function makeCode5() {
  for (let i=0;i<20;i++) {
    const code = String(Math.floor(10000 + Math.random()*90000));
    const exists = db.prepare('SELECT 1 FROM orders WHERE code5=?').get(code);
    if (!exists) return code;
  }
  return String(Date.now()).slice(-5);
}
