/* ============================================================
   نئوتسک — توابع کمکی (Utilities)
   ============================================================ */

"use strict";

/** تبدیل اعداد انگلیسی به فارسی */
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
export function toFa(num) {
  return String(num).replace(/\d/g, (d) => FA_DIGITS[d]);
}

/** تولید شناسه یکتا */
export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/** تبدیل تاریخ به فرمت استاندارد لوکال (yyyy-mm-dd) */
export function toLocalDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** تاریخ امروز به فرمت yyyy-mm-dd */
export function todayStr() {
  return toLocalDateStr(new Date());
}

/** فقط بخش تاریخ (بدون ساعت) */
export function dateOnlyStr(input) {
  if (!input) return "";
  return String(input).slice(0, 10);
}

/** نمایش تاریخ به صورت فارسی */
export function formatDatePersian(isoDate) {
  if (!isoDate) return "";
  try {
    const d = new Date(isoDate + "T00:00:00");
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(d);
  } catch {
    return "";
  }
}

/** فرار از کاراکترهای HTML */
let ESCAPE_DIV = null;
function getEscapeDiv() {
  // ساخت lazy تا در محیط Node (تست‌ها) کرش نکند
  if (!ESCAPE_DIV && typeof document !== "undefined") {
    ESCAPE_DIV = document.createElement("div");
  }
  return ESCAPE_DIV;
}
export function escapeHtml(text) {
  const div = getEscapeDiv();
  if (div) {
    div.textContent = text;
    return div.innerHTML;
  }
  // جایگزین بدون DOM برای محیط Node
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** بررسی سررسید گذشته */
export function isOverdue(task) {
  if (task.completed) return false;
  if (!task.dueDate) return false;
  const due = new Date(task.dueDate + (task.dueTime ? `T${task.dueTime}` : "T23:59:59"));
  return due < new Date();
}

/** بررسی سررسید امروز */
export function isDueToday(task) {
  if (!task.dueDate) return false;
  return dateOnlyStr(task.dueDate) === todayStr();
}

/** کلاس وضعیت تاریخ */
export function dueStatusClass(task) {
  if (isOverdue(task)) return "overdue";
  if (isDueToday(task)) return "due-today";
  return "";
}

/** برچسب تاریخ فرمت‌بندی شده */
export function formatDueLabel(task) {
  if (!task.dueDate) return "";
  const dateStr = formatDatePersian(task.dueDate);
  const timeStr = task.dueTime ? ` ساعت ${task.dueTime.slice(0, 5)}` : "";
  if (isOverdue(task)) return `⚠️ عقب افتاده — ${dateStr}${timeStr}`;
  if (isDueToday(task)) return `📅 امروز${timeStr}`;
  return `🗓️ ${dateStr}${timeStr}`;
}

/** برچسب اولویت فرمت‌بندی شده */
export function formatPriorityLabel(priority, PRIORITY_META) {
  const meta = PRIORITY_META[priority] || PRIORITY_META.medium;
  return `${meta.emoji} ${meta.label}`;
}

/** آمار زیرتسک‌ها */
export function subtaskStats(task) {
  const subs = task.subtasks || [];
  if (subs.length === 0) return { done: 0, total: 0 };
  return {
    done: subs.filter((s) => s.done).length,
    total: subs.length,
  };
}

/** نرمال‌سازی داده‌های زیرتسک */
export function normalizeSubtasks(subtasks) {
  return (subtasks || [])
    .map((s) => {
      const raw = typeof s === "string" ? s : (s && s.text !== undefined ? s.text : s);
      return {
        id: s && s.id ? s.id : genId(),
        text: String(raw).trim(),
        done: Boolean(s && s.done),
      };
    })
    .filter((s) => s.text);
}

/** رندر پیش‌نمایش زیرتسک‌ها */
export function renderSubtasksPreview(task) {
  const subs = task.subtasks || [];
  if (subs.length === 0) return "";
  
  return `
    <div class="subtask-preview">
      ${subs.slice(0, 3).map(s => `
        <div class="subtask-preview-item ${s.done ? "done" : ""}">
          <span class="mini-check"></span>
          <span>${escapeHtml(s.text)}</span>
        </div>
      `).join("")}
      ${subs.length > 3 ? `<div class="subtask-preview-item">+${toFa(subs.length - 3)} زیرتسک دیگر</div>` : ""}
    </div>
  `;
}

/** ایجاد آبجکت تسک پیش‌فرض */
export function createTaskObject(data) {
  return {
    id: genId(),
    title: data.title.trim(),
    notes: (data.notes || "").trim(),
    priority: data.priority || "medium",
    categoryId: data.categoryId || null,
    dueDate: data.dueDate || null,
    dueTime: data.dueTime || null,
    repeat: data.repeat || "none",
    subtasks: normalizeSubtasks(data.subtasks),
    completed: false,
    completedAt: null,
    createdAt: Date.now(),
  };
}

/** محاسبه سررسید بعدی برای تسک تکراری */
export function calculateNextDueDate(completedTask) {
  if (!completedTask.dueDate) return null;
  const d = new Date(completedTask.dueDate + "T00:00:00");
  if (completedTask.repeat === "daily") {
    d.setDate(d.getDate() + 1);
  } else if (completedTask.repeat === "weekly") {
    d.setDate(d.getDate() + 7);
  }
  return toLocalDateStr(d);
}

/** ایجاد کپی تکراری از تسک */
export function createRepeatTask(completedTask) {
  const nextDueDate = calculateNextDueDate(completedTask);
  return {
    id: genId(),
    title: completedTask.title,
    notes: completedTask.notes,
    priority: completedTask.priority,
    categoryId: completedTask.categoryId,
    dueDate: nextDueDate,
    dueTime: completedTask.dueTime,
    repeat: completedTask.repeat,
    subtasks: (completedTask.subtasks || []).map((s) => ({ id: genId(), text: s.text, done: false })),
    completed: false,
    completedAt: null,
    createdAt: Date.now(),
  };
}

/** debounce برای بهینه‌سازی رویدادها */
export function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

/** throttle برای محدود کردن فراخوانی */
export function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/** انتخاب عنصر با مدیریت خطا */
export function $(sel, parent = document) {
  return parent.querySelector(sel);
}

/** انتخاب تمام عناصر */
export function $$(sel, parent = document) {
  return parent.querySelectorAll(sel);
}

/** ایجاد عنصر با کلاس و محتوا */
export function createElement(tag, className = "", innerHTML = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (innerHTML) el.innerHTML = innerHTML;
  return el;
}

/** محاسبه درصد پیشرفت */
export function calculateProgress(done, total) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

/** فرمت عدد با کاما (برای اعداد بزرگ) */
export function formatNumber(num) {
  return toFa(String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
}

/** اعتبارسنجی فرم تسک */
export function validateTaskForm(title) {
  if (!title || !title.trim()) {
    return { valid: false, message: "عنوان تسک را وارد کنید!" };
  }
  return { valid: true };
}

/** مدیریت خطای localStorage */
export function handleStorageError(error, context = "ذخیره‌سازی") {
  console.error(`خطا در ${context}:`, error);
  return "خطا در ذخیره‌سازی! حافظه مرورگر پر شده است.";
}

/* ============================================================
   توابع تقویم شمسی (Persian Calendar)
   ============================================================ */

/** تبدیل تاریخ میلادی به شمسی */
export function toPersianDate(date) {
  const d = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).format(d);
}

/** تبدیل تاریخ میلادی به شمسی کامل (با نام ماه) */
export function toPersianDateFull(date) {
  const d = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(d);
}

/** دریافت روز هفته (۰=شنبه تا ۶=جمعه) */
export function getPersianDayOfWeek(date) {
  const d = date instanceof Date ? date : new Date(date);
  // در جاوااسکریپت ۰=یکشنبه، در تقویم ایرانی ۰=شنبه
  const jsDay = d.getDay();
  return (jsDay + 1) % 7;
}

/** بررسی اینکه آیا عادت در تاریخ خاصی باید انجام شود */
export function isHabitDueOnDate(habit, date) {
  const d = date instanceof Date ? date : new Date(date);
  const dayOfWeek = getPersianDayOfWeek(d);
  
  if (!habit.repeatDays || habit.repeatDays.length === 0) return false;
  return habit.repeatDays.includes(dayOfWeek);
}

/** محاسبه استریک (رایج) عادت */
export function calculateStreak(habit, upToDate = new Date()) {
  if (!habit.completions || habit.completions.length === 0) return 0;
  
  const completions = new Set(habit.completions.map(c => c.split("T")[0]));
  
  // اگر روزهای تکرار خالی یا نامعتبر بود، مثل تکرار روزانه رفتار کن
  // (در غیر این صورت حلقه هرگز به روز منطبق نمی‌رسد و بینهایت می‌شود)
  const repeatDays = (habit.repeatDays || []).filter(
    (d) => Number.isInteger(d) && d >= 0 && d <= 6
  );
  const schedule = repeatDays.length > 0 ? repeatDays : [0, 1, 2, 3, 4, 5, 6];
  
  let streak = 0;
  let checkDate = new Date(upToDate);
  
  // اگر امروز انجام نشده و دیروز هم انجام نشده، استریک صفر است
  const todayLocal = toLocalDateStr(checkDate);
  const yesterday = new Date(checkDate);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = toLocalDateStr(yesterday);
  
  if (!completions.has(todayLocal) && !completions.has(yesterdayStr)) {
    return 0;
  }
  
  // اگر امروز انجام شده، از امروز شروع کن، وگرنه از دیروز
  if (!completions.has(todayLocal)) {
    checkDate = yesterday;
  }
  
  while (true) {
    const dateStr = toLocalDateStr(checkDate);
    const dayOfWeek = getPersianDayOfWeek(checkDate);
    
    // اگر این روز در برنامه تکرار نیست، به روز قبل برو
    if (!schedule.includes(dayOfWeek)) {
      checkDate.setDate(checkDate.getDate() - 1);
      continue;
    }
    
    if (completions.has(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}

/** محاسبه نرخ انجام (Completion Rate) */
export function calculateCompletionRate(habit, days = 30) {
  if (!habit.repeatDays || habit.repeatDays.length === 0) return 0;
  
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - days + 1);
  
  let expectedDays = 0;
  let completedDays = 0;
  const completions = new Set(habit.completions?.map(c => c.split("T")[0]) || []);
  
  const checkDate = new Date(startDate);
  while (checkDate <= endDate) {
    const dayOfWeek = getPersianDayOfWeek(checkDate);
    if (habit.repeatDays.includes(dayOfWeek)) {
      expectedDays++;
      const dateStr = toLocalDateStr(checkDate);
      if (completions.has(dateStr)) {
        completedDays++;
      }
    }
    checkDate.setDate(checkDate.getDate() + 1);
  }
  
  return expectedDays === 0 ? 0 : Math.round((completedDays / expectedDays) * 100);
}

/** ایجاد آبجکت عادت پیش‌فرض */
export function createHabitObject(data) {
  return {
    id: genId(),
    title: data.title.trim(),
    notes: (data.notes || "").trim(),
    categoryId: data.categoryId || null,
    icon: data.icon || "🎯",
    color: data.color || "#a855f7",
    repeatType: data.repeatType || "custom",
    repeatDays: data.repeatDays || [],
    reminderTime: data.reminderTime || null,
    targetCount: data.targetCount || 1,
    completions: [],
    currentStreak: 0,
    bestStreak: 0,
    createdAt: Date.now(),
    archived: false,
  };
}

/** نرمال‌سازی روزهای تکرار عادت */
export function normalizeHabitRepeatDays(repeatType, customDays) {
  const presets = {
    daily: [0,1,2,3,4,5,6],
    weekdays: [0,1,2,3,4],
    weekends: [5,6],
  };
  
  if (presets[repeatType]) {
    return [...presets[repeatType]];
  }
  return customDays || [];
}

/** Simple toast helper (for modular system) */
export function showToast(message, type = "info", detail = "") {
  console.log(`[${type.toUpperCase()}] ${message}`, detail || "");
  // In browser, this would create DOM toast. For now we use console + alert fallback in dev
  if (typeof window !== "undefined" && window.alert) {
    // Only for critical errors in dev
  }
}
