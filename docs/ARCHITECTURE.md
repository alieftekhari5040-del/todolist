<div dir="rtl">

# معماری نئوتسک

این سند معماری پروژه و نقش هر لایه را شرح می‌دهد.

## ۱. نمای کلی

نئوتسک یک اپلیکیشن **Single-Page** بدون فریم‌ورک است که از الگوهای ساده و استاندارد
(Store Pattern + Observer، Event Delegation، Selectors خالص) استفاده می‌کند تا بدون
هیچ وابستگی زمان اجرا، ساختارش تمیز، قابل تست و قابل گسترش باشد.

```
┌─────────────────────────────────────────────────────┐
│                     index.html                      │
│         (قالب استاتیک + <script type="module">)     │
└─────────────────────────┬───────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────┐
│                   app/main.js (ورودی)               │
│   init() • renderAll() • اشتراک استور • میان‌برها    │
└───────┬──────────────┬───────────────┬──────────────┘
        │              │               │
        ▼              ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ app/events/  │ │ app/handlers/│ │ app/render/  │
│ اتصال رویداد │→│ منطق کاربری  │→│ رندر DOM     │
│ DOM به هندلر │ │ (استور+توست) │ │ از state     │
└──────────────┘ └──────┬───────┘ └──────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│                store.js (هسته خالص)                 │
│  state • actions (موتاتورها) • selectors (پرس‌وجو)  │
│  persistState/loadPersistedState (localStorage)     │
└─────────────────────────────────────────────────────┘
```

## ۲. لایه‌ها و مسئولیت‌ها

### `store.js` — هسته‌ی حالت (خالص)
- **بدون وابستگی به DOM** — مستقیم در Node تست می‌شود.
- `createStore(initialState)`: پیاده‌سازی Observer با `subscribe/setState/updateState/getState`.
- `actions`: موتاتورهای state (Immutable — همیشه آرایه/آبجکت جدید برمی‌گردانند).
- `selectors` / `habitSelectors`: پرس‌وجوهای مشتق‌شده (فیلتر، مرتب‌سازی، آمار، استریک).
- `persistState` / `loadPersistedState`: ذخیره‌سازی در `localStorage` با مدیریت خطا.
- `buildBackupPayload`: ساختار استاندارد فایل پشتیبان.

قاعده: **هر تغییری فقط از طریق اکشن‌ها** صورت می‌گیرد؛ هیچ کامپوننتی state را
مستقیم ویرایش نمی‌کند.

### `app/render/` — رندر
- هر ماژول مسئول یک بخش UI است: `tasks`، `sidebar`، `stats`، `habits`، `habitList`،
  `taskModal`، `habitModal`.
- توابع رندر، HTML را از state می‌سازند (`innerHTML`) و همیشه **کل بخش را بازسازی**
  می‌کنند؛ برای همین ساده و بدون حالت اضافه‌اند.
- همه‌ی محتوای کاربر با `escapeHtml` فرار داده می‌شود (ضد XSS).

### `app/handlers/` — منطق کاربری
- یک هندلر = یک اکشن معنادار (افزودن تسک، بایگانی عادت، ایمپورت بکاپ…).
- کار هندلر: خواندن ورودی (DOM یا فرم)، فراخوانی اکشن استور، `store.setState`،
  نمایش توست و باز/بسته کردن مودال.
- هندلرها `renderAll` صدا **نمی‌زنند**؛ رندر خودکار توسط اشتراک استور انجام می‌شود.

### `app/events/` — اتصال DOM
- فقط `addEventListener` و Event Delegation؛ بدون منطق تجاری.
- از `data-*` اتریبیوت‌های رندر شده (مثل `data-toggle-task`) برای پیدا کردن هدف کلیک استفاده می‌شود.

### `app/main.js` — ورودی
- `init()`: بارگذاری داده‌ی ذخیره‌شده → hydrate → رندر اولیه → اتصال رویدادها → میان‌برها.
- اشتراک استور: روی هر تغییر، ذخیره + رندر (با `requestAnimationFrame` برای coalescing).
- `window.Neotask` برای اشکال‌زدایی در کنسول.

### `app/utils/dom.js` — ابزار DOM
- `$`, `$$`, `createElement`, `escapeHtml`, سیستم توست (`showToast`, `showToastWithAction`).
- `utils.js` این‌ها را بازصادر می‌کند تا ماژول‌ها یک مسیر import واحد داشته باشند.
- توابع DOM «lazy» هستند؛ بارگذاری ماژول در Node (تست‌ها) خطا نمی‌دهد.

## ۳. جریان داده (مثال: تکمیل تسک)

```js
// 1) رویداد: کلیک روی چک‌باکس در لیست (app/events/taskList.js — Event Delegation)
// 2) هندلر (app/handlers/tasks.js):
const result = actions.toggleTask(store.getState(), id);
store.setState(result);            // ← notify() به شنوندگان
// 3) اشتراک (app/main.js):
//    persistState(state) + requestAnimationFrame(renderAll)
// 4) renderAll: stats/tasks/sidebar/badges همگی از state جدید بازسازی می‌شوند
```

## ۴. مدل داده

```js
// Task
{
  id, title, notes, priority: "low|medium|high",
  categoryId: string|null, dueDate: "yyyy-mm-dd"|null,
  dueTime: "HH:mm"|null, repeat: "none|daily|weekly",
  subtasks: [{ id, text, done }],
  completed, completedAt, createdAt
}

// Habit
{
  id, title, notes, categoryId, icon, color,
  repeatType: "daily|weekdays|weekends|custom",
  repeatDays: [0..6],          // 0=شنبه … 6=جمعه
  targetCount, completions: ["yyyy-mm-ddT…Z"],
  currentStreak, bestStreak, createdAt, archived
}

// Category  { id, name, color, icon }
```

## ۵. تقویم شمسی

تبدیل تاریخ میلادی↔شمسی از طریق `Intl.DateTimeFormat("fa-IR")` انجام می‌شود.
«روز هفته» در تقویم ایرانی از شنبه (۰) شروع می‌شود؛ تابع `getPersianDayOfWeek`
این اختلاف را با فرمول `(jsDay + 1) % 7` جبران می‌کند.

## ۶. تست‌ها

| فایل | نوع | پوشش |
|---|---|---|
| `test/logic.test.js` | واحد (Node) | استور، اکشن‌ها، سلکتورها، ابزارها، بکاپ، ذخیره‌سازی |
| `test/app.test.js` | یکپارچه (jsdom) | راه‌اندازی، رندر، رویدادها، مودال‌ها، Drag & Drop، ناوبری |

اجرا: `npm test` (معادل `node --test`).

## ۷. نکات توسعه

- **اضافه‌کردن قابلیت جدید**: سلکتور/اکشن در `store.js` → رندر در `app/render/` →
  هندلر در `app/handlers/` → اتصال رویداد در `app/events/` → تست.
- فونت وزیرمتن به‌صورت لوکال در `assets/fonts/` است تا آفلاین هم کار کند.
- سرور `server/server.js` بدون وابستگی است و فقط برای سرو فایل‌ها (ESM نیاز به HTTP دارد).

</div>
