# 📋 Kim qaysi sahifani qiladi?

Salom, jamoa! 👋

Bizning loyihamiz — **Uzum Market'ga o'xshagan sayt**. Header'da 6 ta kategoriya linki bor.
Linkni bossang, sahifa ochiladi va pastda **kimning ismi yozilgan bo'lsa — o'sha sahifani
o'sha odam qiladi**. 😊

## 🗂️ Jadval: kim, qaysi sahifa, qaysi fayl

| Kim? | Qaysi sahifa? | Link (manzil) | Qaysi faylda kod yozadi? |
|---|---|---|---|
| 🔴 **Zafar** | Mebel | `/category/mebel` | `src/pages/Mebel.jsx` |
| 🟣 **Shahriyor** | Elektronika | `/category/elektronika` | `src/pages/Elektronika.jsx` |
| 🟢 **Saidazim** | Kiyim | `/category/kiyim` | `src/pages/Kiyim.jsx` |
| 🟪 **Mirzohid** | Poyabzallar | `/category/poyabzallar` | `src/pages/Poyabzallar.jsx` |
| 🔵 **Akbar** | Turizm, baliq ovi va ovchilik | `/category/turizm-baliq-ovi` | `src/pages/Turizm.jsx` |
| 🟡 **Yusuf** | Maishiy texnika | `/category/maishiy-texnika` | `src/pages/MaishiyTexnika.jsx` |

Har kimning o'z kitobchasi ham bor — `docs/` papkasida. Masalan, Zafar o'z vazifasini
[docs/zafar.md](docs/zafar.md) faylidan o'qiydi.

## 📄 Har bir sahifada nima bo'lishi kerak?

Har bir o'quvchi O'Z sahifasida shularni qiladi:

1. Sahifa tepasida kategoriya nomi katta yozilgan bo'lsin (allaqachon bor ✅)
2. Kamida **6 ta mahsulot** kartochka bo'lib tursin. Har bir kartochkada:
   - mahsulot rasmi (yoki rang/emoji)
   - mahsulot nomi
   - narxi (masalan: "1 200 000 so'm")
   - "Savatga" tugmasi
3. Mahsulotlarni o'zing o'ylab top va faylning ichida ro'yxat (massiv) qilib yoz
4. Chiroyli qilish uchun Tailwind klasslaridan foydalan (masalan `grid`, `rounded-xl`, `shadow`)

## ⚠️ Eng muhim 3 ta qoida

1. **Faqat o'z faylingda ishla!** Boshqaning fayliga tegma. Jadvalga qara — sening fayling qaysi ekan.
2. **Umumiy fayllarga tegma:** `App.jsx`, `Header.jsx`, `Home.jsx`, `main.jsx`, `index.css`,
   `Placeholder.jsx` — bular hammaniki. O'zgartirish kerak bo'lsa, avval jamoadan so'ra.
3. **Ishlashdan oldin doim `git pull` qil** — do'stlaring yozgan yangi kodlarni olib olasan.

## 🐙 GitHub'da qanday ishlaymiz? (qadam-baqadam)

1. Loyihani kompyuteringga ol (faqat 1-marta):
   ```bash
   git clone <repo-manzili>
   cd 2-dars
   npm install
   ```
2. O'z isming bilan yangi branch (shoxcha) och:
   ```bash
   git checkout -b zafar
   ```
   (o'rniga o'z ismingni yoz: mirzohid, akbar, shahriyor, saidazim, yusuf)
3. O'z faylingda kod yoz. Saytni ko'rish uchun:
   ```bash
   npm run dev
   ```
4. Ishing tayyor bo'lsa, saqlab GitHub'ga jo'nat:
   ```bash
   git add .
   git commit -m "Mebel sahifasi: mahsulot kartochkalari qo'shildi"
   git push origin zafar
   ```
5. GitHub saytiga kirib **Pull Request** (PR) och — bu "mening ishimni tekshirib, qo'shib qo'yinglar" degani.
6. Do'stlaringdan bittasi ishingni ko'rib **Approve** bosadi, keyin **Merge** qilinadi. 🎉

## ▶️ Saytni ishga tushirish

```bash
npm install
npm run dev
```

Keyin brauzerda ochilgan manzilga kir (odatda http://localhost:5173).
