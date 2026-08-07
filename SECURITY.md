# سیاست امنیتی | Security Policy

## 🇮🇷 فارسی

### گزارش آسیب‌پذیری

اگر آسیب‌پذیری امنیتی در نئوتسک پیدا کردید، لطفاً آن را **به‌صورت خصوصی** گزارش کنید و Issue عمومی نسازید:

1. از بخش **Security → Report a vulnerability** در همین مخزن (GitHub Private Vulnerability Reporting) استفاده کنید؛ یا
2. برای صاحب مخزن از طریق پروفایل گیت‌هاب پیام بفرستید.

لطفاً موارد زیر را در گزارش بیاورید:

- توضیح آسیب‌پذیری و تأثیر احتمالی آن
- مراحل بازتولید (گام‌به‌گام)
- نسخه / کامیت موردنظر
- مرورگر و سیستم‌عامل (در صورت ارتباط)

**زمان پاسخ‌گویی:** تلاش می‌کنیم ظرف ۷ روز پاسخ اولیه بدهیم.

### محدوده (Scope)

نئوتسک یک برنامهٔ کاملاً سمت-کلاینت و آفلاین است:

- همهٔ داده‌ها در `localStorage` مرورگر خودِ کاربر می‌ماند؛ هیچ داده‌ای به سروری ارسال نمی‌شود.
- `server/server.js` فقط یک سرور فایل محلی برای توسعه است؛ به‌صورت پیش‌فرض روی `127.0.0.1` (فقط دستگاه خودتان) listen می‌کند و دسترسی به فایل‌های خارج از ریشهٔ پروژه را مسدود می‌کند. آن را بدون فایروال/مجوز روی آدرس عمومی اجرا نکنید.
- پروژه هیچ وابستگی runtime ندارد؛ فقط ابزارهای توسعه (ESLint/Prettier) به‌صورت devDependency نصب می‌شوند که توسط Dependabot به‌روز نگه داشته می‌شوند.

### نسخه‌های پشتیبانی‌شده

| نسخه               | پشتیبانی |
| ------------------ | -------- |
| آخرین نسخهٔ `main` | ✅       |
| نسخه‌های قدیمی‌تر  | ❌       |

---

## 🇬🇧 English

### Reporting a Vulnerability

Please report security vulnerabilities **privately** — do not open a public issue:

1. Use **Security → Report a vulnerability** (GitHub Private Vulnerability Reporting) on this repository; or
2. Contact the maintainer via their GitHub profile.

Include a description, reproduction steps, the affected version/commit, and your browser/OS if relevant. We aim to respond within **7 days**.

### Scope

- Neotask is a fully client-side, offline app — all data stays in the user's own `localStorage`; nothing is transmitted.
- `server/server.js` is a local-only development file server; it binds to `127.0.0.1` by default and blocks path traversal outside the project root. Do not expose it on a public interface without proper network controls.
- There are no runtime dependencies; only dev tooling (ESLint/Prettier) is installed, kept up to date via Dependabot.

Only the latest version on `main` receives security fixes.
