/* ============================================================
   نئوتسک — رندر آیتم‌های عادت (Habit Items)
   ============================================================ */

import { store } from "../../store.js";
import { SELECTORS, WEEK_DAYS } from "../../constants.js";
import { $, escapeHtml, toFa, toLocalDateStr, calculateStreak, calculateCompletionRate } from "../../utils.js";

/** رندر یک آیتم عادت (نمای امروز و ماه) */
export function renderHabitListItem(habit) {
  const state = store.getState();
  const catMap = new Map(state.categories.map((c) => [c.id, c]));
  const cat = catMap.get(habit.categoryId);

  const today = toLocalDateStr(new Date());
  const isCompleted = habit.completions?.some((c) => c.startsWith(today)) || false;
  const streak = calculateStreak(habit);
  const rate = calculateCompletionRate(habit);

  return `
    <li class="habit-item ${isCompleted ? "completed" : ""}" data-habit-id="${habit.id}">
      <div class="habit-main">
        <button class="habit-checkbox ${isCompleted ? "checked" : ""}"
                data-toggle-habit="${habit.id}"
                aria-label="${isCompleted ? "لغو انجام" : "انجام شده"}"
                style="--habit-color: ${habit.color}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
        </button>

        <div class="habit-content">
          <div class="habit-header">
            <span class="habit-icon" style="color: ${habit.color}">${escapeHtml(habit.icon)}</span>
            <h3 class="habit-title">${escapeHtml(habit.title)}</h3>
            <span class="habit-streak-badge">🔥 ${toFa(streak)}</span>
          </div>

          <div class="habit-meta">
            ${cat ? `<span class="habit-tag"><span class="dot" style="background:${cat.color}"></span>${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</span>` : ""}
            <span class="habit-rate">نرخ: ${toFa(rate)}٪</span>
            ${habit.targetCount > 1 ? `<span class="habit-target">هدف: ${toFa(habit.targetCount)} بار</span>` : ""}
            ${habit.reminderTime ? `<span class="habit-reminder">⏰ ${habit.reminderTime.slice(0, 5)}</span>` : ""}
            <span class="habit-repeat-info">${renderRepeatInfo(habit)}</span>
          </div>

          ${habit.notes ? `<div class="habit-notes">${escapeHtml(habit.notes)}</div>` : ""}
        </div>
      </div>

      <div class="habit-actions">
        <button class="habit-action-btn edit" data-edit-habit="${habit.id}" title="ویرایش">✏️</button>
        <button class="habit-action-btn archive" data-archive-habit="${habit.id}" title="${habit.archived ? "بازگردانی" : "بایگانی"}">${habit.archived ? "📥" : "📦"}</button>
        <button class="habit-action-btn delete" data-del-habit="${habit.id}" title="حذف">🗑️</button>
      </div>
    </li>
  `;
}

/** متن قابل‌فهم روزهای تکرار */
export function renderRepeatInfo(habit) {
  const repeatDays = habit.repeatDays || [];
  if (repeatDays.length === 0) return "بدون روز مشخص";

  const dayNames = repeatDays.map((d) => WEEK_DAYS.find((w) => w.value === d)?.short).filter(Boolean);
  if (dayNames.length === 7) return "هر روز";
  if (dayNames.length === 5 && !repeatDays.includes(5) && !repeatDays.includes(6)) return "شنبه تا چهارشنبه";
  if (dayNames.length === 2 && repeatDays.includes(5) && repeatDays.includes(6)) return "پنجشنبه و جمعه";
  return dayNames.join("، ");
}

/** دریافت عنصر لیست عادت‌ها (برای ابزارهای داخلی) */
export function getHabitListElement() {
  return $(SELECTORS.habitList);
}
