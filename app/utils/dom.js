/* ============================================================
   نئوتسک — ابزارهای DOM (Dom Utils)
   توابعی که به document نیاز دارند؛ در محیط Node (تست‌ها)
   فقط وقتی اجرا می‌شوند که واقعاً صدا زده شوند.
   ============================================================ */

import { TOAST_DEFAULTS } from "../../constants.js";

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

/** فرار از کاراکترهای HTML (lazy تا در Node هم قابل بارگذاری باشد) */
let escapeDiv = null;
export function escapeHtml(text) {
  // ساخت lazy تا در محیط‌های بدون DOM (مثل Node) ماژول قابل بارگذاری باشد
  if (!escapeDiv) escapeDiv = document.createElement("div");
  escapeDiv.textContent = text;
  return escapeDiv.innerHTML;
}

/* ============================================================
   سیستم اعلان (Toast)
   ============================================================ */

let toastContainer = null;

/** دریافت کانتینر توست‌ها (ساخته می‌شود اگر وجود نداشته باشد) */
function getToastContainer() {
  if (toastContainer && document.body.contains(toastContainer)) return toastContainer;
  toastContainer = document.querySelector("#toastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    toastContainer.className = "toast-container";
    toastContainer.setAttribute("aria-live", "polite");
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

/** ایجاد و نمایش توست */
function createToast(message, type = "info", detail = "", action = null, onAction = null) {
  const icons = TOAST_DEFAULTS.icons;
  const duration = type === "info" && action ? TOAST_DEFAULTS.undoDuration : TOAST_DEFAULTS.duration;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <div class="toast-body">
      <strong>${escapeHtml(message)}</strong>
      ${detail ? `<div class="toast-detail">${escapeHtml(detail)}</div>` : ""}
    </div>
    ${action ? `<button class="toast-action" data-toast-action>${escapeHtml(action)}</button>` : ""}
  `;

  if (action && onAction) {
    toast.querySelector("[data-toast-action]").addEventListener("click", () => {
      onAction();
      removeToast(toast);
    });
  }

  getToastContainer().appendChild(toast);

  setTimeout(() => removeToast(toast), duration);
  return toast;
}

/** حذف نرم توست */
function removeToast(toast) {
  if (!toast.isConnected) return;
  toast.classList.add("removing");
  setTimeout(() => toast.remove(), 300);
}

/** نمایش توست ساده */
export function showToast(message, type = "info", detail = "") {
  createToast(message, type, detail);
}

/** نمایش توست با دکمه‌ی عملیات (مثلاً بازگردانی) */
export function showToastWithAction(message, detail, actionLabel, onAction) {
  createToast(message, "info", detail, actionLabel, onAction);
}
