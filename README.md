# Eco Beauty by O'g'iloy — Xaridorlar sayti 🌸

Bu — mijozlar tovarlarni ko'rib, savatga solib, buyurtma beradigan sayt. Sotuvchi joylagan har bir tovar shu yerda avtomatik ko'rinadi (rasmi, narxi, tavsifi, nalichidagi miqdori bilan birga).

Bu sayt **eco-beauty-seller** bilan bitta umumiy Firebase bazasidan foydalanadi, shuning uchun ular albatta bir xil Firebase konfiguratsiyasiga ulanishi kerak.

## Sozlash

1. `eco-beauty-seller` loyihasidagi **README.md** faylida yozilgan barcha qadamlarni bajarib, Firebase loyihasini yarating (agar hali yaratmagan bo'lsangiz).
2. `.env.local.example` faylini `.env.local` deb nusxalang:
   ```bash
   cp .env.local.example .env.local
   ```
3. `eco-beauty-seller/.env.local` faylidagi **aynan bir xil** qiymatlarni shu faylga ham kiriting.
4. O'rnatish va ishga tushirish:
   ```bash
   npm install
   npm run dev
   ```
5. `http://localhost:3000` da xaridorlar saytini ko'rasiz.

## Nima qiladi

- **Bosh sahifa** — brend taqdimoti, turkumlar, yangi tovarlar
- **Katalog** — barcha tovarlar, qidiruv va turkum bo'yicha filtr
- **Tovar sahifasi** — rasm, batafsil ma'lumot, nalichi holati, savatga qo'shish
- **Savat** — miqdorni o'zgartirish, buyurtma ma'lumotlarini kiritib yuborish
- **Yuqori qismda** — sotuvchining Telegram va Instagram ikonkalari (sozlamalar sotuvchi panelidan boshqariladi)

Buyurtma yuborilganda u avtomatik ravishda sotuvchi panelidagi **Buyurtmalar** bo'limida paydo bo'ladi, shu bilan birga tovarning nalichidagi miqdori kamayadi.

## Deploy qilish

`eco-beauty-seller/README.md` dagi Vercel bo'yicha ko'rsatmalarga amal qiling — bu saytni alohida domenga (masalan `shop-eco-beauty.vercel.app`) joylang.
# shop-buyer
# shop-buyer
