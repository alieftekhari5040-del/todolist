# Changelog

All notable changes to Neotask will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- رفع حلقهٔ بی‌نهایت `calculateStreak` وقتی برنامهٔ تکرار عادت خالی است — قبلاً کلیک روی تکمیل چنین عادتی UI را فریز می‌کرد و تست‌ها hang می‌شدند
- رفع اجرای تست‌ها: `utils.js` دیگر هنگام import به `document` وابسته نیست (ساخت lazy عنصر escape) و اسکریپت `npm test` با `node --test` روی Node 20+ کار می‌کند
- رفع ۱۵ خطای ESLint (globalهای browser/node، import بلااستفاده) — اکنون lint بدون خطاست
- سخت‌سازی چک مسیر در سرور توسعه (بستن دورزدن `startsWith` از مسیر هم‌پیشوند) + پشتیبانی از متغیر `HOST`

### Added

- GitHub Actions CI: اجرای lint، بررسی format، تست‌ها روی Node 20/22/24 و smoke test سرور برای push/PR
- تنظیمات Dependabot (به‌روزرسانی هفتگی npm و github-actions)
- `SECURITY.md` (راهنمای گزارش آسیب‌پذیری، فارسی + انگلیسی)

### Changed

- فرمت یکدست Prettier روی کل مخزن
- پوشهٔ نیمه‌تمام `app/` (ریفکتور ماژولار WIP که به محصول متصل نیست) موقتاً از lint/format مستثنا شد تا تصمیم نهایی (حذف یا تکمیل) گرفته شود
- حداقل نسخهٔ Node برای ابزار توسعه: ۲۰+
- README به‌روز شد: حذف ادعاهای ناموجود (Husky)، افزودن بج CI، مستندسازی `PORT`/`HOST` و وضعیت واقعی `app/` و `i18n.js`

## [3.0.0] - 2026-08-06

### Added

- مدیریت کامل تسک‌ها با اولویت، سررسید، تکرار و زیرتسک
- سیستم عادت‌ها با استریک، نرخ انجام و تقویم هفتگی
- تم نئونی دارک لوکس + فونت وزیرمتن آفلاین
- حالت فوکوس، فیلترهای سریع و Drag & Drop
- پشتیبان‌گیری و بازیابی کامل JSON
- میان‌برهای کیبورد
- تست‌های واحد با `node --test`
- ساختار ماژولار (app/events, handlers, render)
- سرور سبک Node.js + اسکریپت `run.sh`

### Fixed

- رفع مشکلات ReferenceError در نسخه‌های قبلی
- بهبود ذخیره‌سازی عادت‌ها
- رفع مشکلات رندر بعد از فیلتر

### Changed

- بازطراحی کامل رابط کاربری
- مهاجرت به الگوی Store Pattern
- بهبود عملکرد و خوانایی کد

## [2.x] - Previous versions

- نسخه‌های اولیه مدیریت تسک
