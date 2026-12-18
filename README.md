# KHABIBULLAYEV MASHINA DOKONI

Frontend + backend bitta loyihada.

## Ishga tushirish
```bash
npm start
```
Keyin oching:
- Sayt: http://localhost:3000
- Admin panel: http://localhost:3000/admin.html

## Admin
- Default parol: `admin123`
- Parolni o'zgartirish (PowerShell):
```powershell
$env:ADMIN_PASSWORD="yangi_parol"; npm start
```

## Admin panel imkoniyatlari
- Mashina qo'shish (rasm, nomi, narxi, yili, jami soni, sotildi, qoldi, kategoriya)
- Mavjud mashinalarni ko'rish/o'chirish
- Mijoz buyurtmalarini ko'rish
- 5 xonali kod orqali mijozni topish va "Topshirildi" belgilash

## Buyurtma oqimi
1. Mijoz saytda mashinani tanlab, ism/familiya/yosh/manzilini kiritadi.
2. Tizim unga 5 xonali kod beradi.
3. Mijoz kod bilan avtosalonga keladi.
4. Admin panelda kod kiritiladi va qaysi mashina ekani ko'rinadi.

## Ma'lumotlar qayerda saqlanadi?
- `data/app.db` (SQLite) — mashinalar va buyurtmalar
- `public/cars/uploads/` — admin panel orqali yuklangan rasmlar

## Xotira / bazaga taalluqli
- SQLite fayl asosida ishlaydi, alohida DB server shart emas.
- 1000+ mashina qo'shish odatda muammo emas (matn ma'lumotlari yengil).
- Katta joyni asosan **rasmlar** egallaydi. Maslahat:
  - rasmlarni `.jpg/.webp` qilib, 300-800 KB atrofida saqlang
  - juda katta (5-10MB) original rasmlarni yuklamang
- Zaxira (backup) uchun `data/app.db` va `public/cars/uploads/` ni nusxalab qo'ying.
