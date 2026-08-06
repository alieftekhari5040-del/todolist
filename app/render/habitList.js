/* ============================================================
   نئوتسک — رندر عادت‌ها (Habits Rendering) - Part 2
   ============================================================ */

import { store, habitSelectors } from "../../store.js";
import { SELECTORS, WEEK_DAYS, HABIT_ICONS, HABIT_REPEAT_OPTIONS } from "../../constants.js";
import { $, $$, escapeHtml, toFa, toPersianDateFull, isHabitDueOnDate, calculateCompletionRate, toLocalDateStr } from "../../utils.js";

/** رندر آیتم لیست عادت (حالت ماهانه) */
export function renderHabitListItem(habit) {
  const streak = habit.currentStreak || 0;
  const rate = calculateCompletionRate(habit);
  const completedToday = habit.completions?.some((c) => c.split("T")[0] === toLocalDateStr(new Date())) || false;

  return `
    <div class="habit-list-item ${completedToday ? "completed" : ""}" data-habit-id="${habit.id}">
      <div class="habit-list-main">
        <div class="habit-icon" style="background: ${habit.color || "#a855f7"}">${habit.icon || "🎯"}</div>
        <div class="habit-info">
          <h4>${escapeHtml(habit.title)}</h4>
          <div class="habit-meta">
            <span>استریک: ${toFa(streak)}</span>
            <span>نرخ: ${toFa(rate)}%</span>
            ${habit.targetCount > 1 ? `<span>هدف: ${toFa(habit.targetCount)}/روز</span>` : ""}
          </div>
        </div>
      </div>
      <div class="habit-list-actions">
        <button class="habit-action-btn" data-habit-toggle="${habit.id}" aria-label="${completedToday ? "لغو انجام" : "انجام شد"}">${completedToday ? "✅" : "➕"}</button>
        <button class="habit-action-btn" data-habit-edit="${habit.id}">✏️</button>
        <button class="habit-action-btn archive" data-habit-archive="${habit.id}">${habit.archived ? "📦" : "📁"}</button>
        <button class="habit-action-btn delete" data-habit-delete="${habit.id}">🗑️</button>
      </div>
    </div>
  `;
}

/** رندر تقویم هفته */
export function renderHabitWeekCalendar(habits) {
  const habitWeekCalendar = $("#habitWeekCalendar");
  if (!habitWeekCalendar) return;

  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  let html = `<div class="habit-week-header">`;
  WEEK_DAYS.forEach((day) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + day.value);
    const isToday = date.toDateString() === today.toDateString();
    html += `<div class="habit-week-day ${isToday ? "today" : ""}">
      <span class="day-name">${day.short}</span>
      <span class="day-date">${toFa(date.getDate())}</span>
    </div>`;
  });
  html += `</div><div class="habit-week-grid">`;

  habits.forEach((habit) => {
    html += `<div class="habit-week-row" data-habit-id="${habit.id}">
      <div class="habit-week-name" style="border-color: ${habit.color || "#a855f7"}">
        <span class="habit-icon-mini" style="background: ${habit.color || "#a855f7"}">${habit.icon || "🎯"}</span>
        ${escapeHtml(habit.title)}
      </div>`;
    WEEK_DAYS.forEach((day) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + day.value);
      const dateStr = toLocalDateStr(date);
      const isDue = isHabitDueOnDate(habit, date);
      const isCompleted = habit.completions?.some((c) => c.split("T")[0] === dateStr) || false;
      const isFuture = date > today;
      html += `<button class="habit-week-cell ${isDue ? "due" : ""} ${isCompleted ? "completed" : ""} ${isFuture ? "future" : ""} ${!isDue ? "not-due" : ""}"
        data-habit-id="${habit.id}" data-date="${dateStr}" ${isFuture || !isDue ? "disabled" : ""}
        aria-label="${escapeHtml(habit.title)} - ${toPersianDateFull(date)}">${isCompleted ? "✅" : isDue ? "⬜" : "—"}</button>`;
    });
    html += `</div>`;
  });

  html += `</div>`;
  habitWeekCalendar.innerHTML = html;
}

/** رندر اطلاعات تکرار */
export function renderRepeatInfo(habit) {
  if (!habit.repeatDays || habit.repeatDays.length === 0) return "بدون تکرار";

  const dayNames = habit.repeatDays.map((d) => WEEK_DAYS.find((w) => w.value === d)?.short).filter(Boolean);
  if (dayNames.length === 7) return "هر روز";
  if (dayNames.length === 5 && !habit.repeatDays.includes(5) && !habit.repeatDays.includes(6)) return "شنبه تا چهارشنبه";
  if (dayNames.length === 2 && habit.repeatDays.includes(5) && habit.repeatDays.includes(6)) return "پنجشنبه و جمعه";
  return dayNames.join("، ");
}