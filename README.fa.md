# ✨ نئوتسک (Neotask) v3

> مدیریت هوشمند تسک‌ها و عادت‌ها با طراحی لوکس نئونی — کاملاً فارسی، سمت‌کلاینت و آفلاین

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-❤️-red)](https://github.com/alieftekhari5040-del/todolist)
[![JavaScript](https://img.shields.io/badge/JavaScript-ESM-blue)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Yes-success)](https://github.com/alieftekhari5040-del/todolist)

**نئوتسک** یک اپلیکیشن کاملاً **رایگان، بدون بک‌اند و آفلاین** برای مدیریت تسک‌ها و عادت‌هاست که با تم نئونی دارک زیبا، رابط کاربری فارسی و تجربه کاربری فوق‌العاده طراحی شده.

---

## 🚀 پیش‌نمایش زنده (Live Demo)

> **برای تست فوری:** روی فایل `run.sh` دوبار کلیک کنید یا دستور زیر را اجرا کنید.

```bash
chmod +x run.sh && ./run.sh
```

یا مستقیماً باز کنید:

```bash
node server/server.js
# سپس به آدرس http://127.0.0.1:8000 بروید
```

---

## ✨ ویژگی‌های کلیدی

### ✅ مدیریت تسک‌ها

- اولویت‌بندی (بالا / متوسط / پایین)
- سررسید + ساعت دقیق
- تکرار روزانه یا هفتگی
- زیرتسک‌های نامحدود
- دسته‌بندی با رنگ و آیکون
- حالت فوکوس (فقط کارهای مهم)
- فیلتر سریع (امروز، عقب‌افتاده، آینده، اولویت بالا)
- جستجو + مرتب‌سازی
- **Drag & Drop** برای جابه‌جایی تسک‌ها

### 🔥 مدیریت عادت‌ها

- استریک (Streak) هوشمند
- نرخ انجام (Completion Rate)
- تکرار سفارشی (روزهای هفته)
- یادآوری زمانی
- تقویم هفتگی بصری
- بایگانی عادت‌ها
- آمار لحظه‌ای

### 🎨 تجربه کاربری

- تم نئونی دارک لوکس
- کاملاً راست‌چین و فارسی
- فونت وزیرمتن (آفلاین)
- میان‌برهای کیبورد
- اعلان‌های زیبا (Toast)
- پشتیبان‌گیری و بازیابی کامل (JSON)
- ذخیره‌سازی خودکار در `localStorage`

---

## ⌨️ میان‌برهای کیبورد

| کلید    | عملکرد                 |
| ------- | ---------------------- |
| `N`     | افزودن تسک جدید        |
| `/`     | فوکوس روی جستجو        |
| `Esc`   | بستن مودال‌ها          |
| `Enter` | افزودن زیرتسک در مودال |

---

## 🛠️ راه‌اندازی سریع

### روش ۱: اسکریپت خودکار (توصیه‌شده)

```bash
git clone https://github.com/alieftekhari5040-del/todolist.git
cd todolist
chmod +x run.sh
./run.sh
```

### روش ۲: با Node.js

```bash
node server/server.js
```

### روش ۳: با Python

```bash
python3 -m http.server 8000
```

> ⚠️ **نکته:** برنامه از ماژول‌های ES استفاده می‌کند، بنابراین باید از طریق سرور HTTP باز شود (نه باز کردن مستقیم فایل HTML).

---

## 📁 ساختار پروژه

```
todolist/
├── app.js                 # منطق اصلی برنامه
├── index.html             # ساختار صفحه + متا تگ‌های SEO
├── style.css              # تم نئونی دارک + انیمیشن‌ها
├── store.js               # مدیریت حالت (Store + Actions + Selectors)
├── utils.js               # توابع کمکی + تقویم شمسی + استریک
├── constants.js           # ثابت‌ها، SELECTORS، پیام‌ها
│
├── app/                   # ساختار ماژولار (در حال توسعه)
│   ├── events/
│   ├── handlers/
│   ├── render/
│   └── main.js
│
├── assets/
│   ├── fonts/             # فونت وزیرمتن (woff2)
│   └── favicon.svg
│
├── server/
│   └── server.js          # سرور HTTP سبک (Node)
│
├── test/
│   └── logic.test.js      # تست‌های واحد
│
├── .github/
│   ├── CONTRIBUTING.md
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── run.sh                 # اسکریپت اجرا خودکار
├── package.json
├── LICENSE
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── .gitignore
└── README.md
```

---

## 🧪 تست‌ها

```bash
npm test
# یا
node --test test/
```

تست‌ها شامل موارد زیر هستند:

- Store و Actions
- Selectors
- توابع عادت (استریک و نرخ انجام)
- پشتیبان‌گیری
- اعتبارسنجی

---

## 🧩 تکنولوژی‌ها

- **Pure JavaScript** (ES Modules)
- **No framework** — سبک و سریع
- **localStorage** برای ذخیره‌سازی
- **CSS Variables + Neon Design**
- **Persian Calendar** (Intl + محاسبات سفارشی)
- **Drag & Drop API**

---

## 📸 اسکرین‌شات‌ها

> **پیشنهاد:** چند اسکرین‌شات از اپلیکیشن اضافه کنید (بخش تسک‌ها، عادت‌ها، مودال و تقویم)

![نئوتسک - لیست تسک‌ها](https://via.placeholder.com/800x450/0a0118/a855f7?text=Neotask+-+Tasks)

![نئوتسک - مدیریت عادت‌ها](https://via.placeholder.com/800x450/0a0118/22d3ee?text=Neotask+-+Habits)

---

## 🤝 مشارکت

از مشارکت شما خوشحال می‌شویم!

1. ریپازیتوری را Fork کنید
2. یک برنچ جدید بسازید (`git checkout -b feature/amazing-feature`)
3. تغییرات خود را Commit کنید
4. به برنچ اصلی Push کنید
5. یک Pull Request باز کنید

لطفاً قبل از ارسال PR، تست‌ها را اجرا کنید:

```bash
npm test
```

---

## 📄 لایسنس

این پروژه تحت لایسنس **MIT** منتشر شده است.

---

## ❤️ حمایت

اگر نئوتسک براتون مفید بود، لطفاً به پروژه ⭐ بدید و آن را با دیگران به اشتراک بگذارید.

---

**ساخته شده با 💜 توسط جامعه فارسی‌زبان**

> نسخه نهایی v3.1.0 (تمیز و حرفه‌ای) — آماده برای استفاده روزمره
