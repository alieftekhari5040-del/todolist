/* ============================================================
   نئوتسک — رندر عادت‌ها (Habits Rendering) - Part 1
   ============================================================ */

import { store, habitSelectors } from "../../store.js";
import {
  $,
  escapeHtml,
  toFa,
  isHabitDueOnDate,
  calculateCompletionRate,
  toLocalDateStr,
} from "../../utils.js";
import { renderHabitListItem, renderHabitWeekCalendar, renderRepeatInfo } from "./habitList.js";

/** رندر محتوای عادت‌ها */
export function renderHabits() {
  const state = store.getState();
  const habits = habitSelectors.getVisibleHabits(state);
  const habitsGrid = $("#habitsGrid");
  const habitsList = $("#habitsList");
  const habitWeekCalendar = $("#habitWeekCalendar");
  const emptyState = $("#habitsEmptyState");
  const habitViewMode = state.habitViewMode || "today";

  renderHabitStats(state);

  if (habits.length === 0) {
    if (habitsGrid) habitsGrid.innerHTML = "";
    if (habitsList) habitsList.innerHTML = "";
    if (habitWeekCalendar) habitWeekCalendar.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    return;
  }

  if (emptyState) emptyState.style.display = "none";

  switch (habitViewMode) {
    case "today":
      if (habitsGrid) {
        habitsGrid.style.display = "grid";
        habitsGrid.innerHTML = habits.map((h) => renderHabitCard(h)).join("");
      }
      if (habitsList) habitsList.style.display = "none";
      if (habitWeekCalendar) habitWeekCalendar.style.display = "none";
      break;
    case "week":
      if (habitWeekCalendar) {
        habitWeekCalendar.style.display = "block";
        renderHabitWeekCalendar(habits);
      }
      if (habitsGrid) habitsGrid.style.display = "none";
      if (habitsList) habitsList.style.display = "none";
      break;
    case "month":
      if (habitsList) {
        habitsList.style.display = "block";
        habitsList.innerHTML = habits.map((h) => renderHabitListItem(h)).join("");
      }
      if (habitsGrid) habitsGrid.style.display = "none";
      if (habitWeekCalendar) habitWeekCalendar.style.display = "none";
      break;
  }
}

/** رندر آمار عادت‌ها */
function renderHabitStats(state) {
  const stats = habitSelectors.getHabitStats(state);
  const dueTodayEl = $("#habitDueToday");
  const activeEl = $("#habitActive");
  const streakEl = $("#habitStreak");
  const rateEl = $("#habitRate");

  if (dueTodayEl) dueTodayEl.textContent = toFa(stats.dueToday);
  if (activeEl) activeEl.textContent = toFa(stats.active);
  if (streakEl) streakEl.textContent = toFa(stats.maxStreak);
  if (rateEl) rateEl.textContent = `${toFa(stats.avgRate)}%`;
}

/** رندر کارت عادت (حالت روزانه) */
function renderHabitCard(habit) {
  const streak = habit.currentStreak || 0;
  const rate = calculateCompletionRate(habit);
  const isDueToday = isHabitDueOnDate(habit, new Date());
  const completedToday =
    habit.completions?.some((c) => c.split("T")[0] === toLocalDateStr(new Date())) || false;

  const category = habit.categoryId
    ? store.getState().categories.find((c) => c.id === habit.categoryId)
    : null;

  return `
    <article class="habit-card ${completedToday ? "completed" : ""} ${isDueToday ? "due-today" : ""}" data-habit-id="${habit.id}" style="--habit-color: ${habit.color || "#a855f7"}">
      <div class="habit-header">
        <div class="habit-icon" style="background: ${habit.color || "#a855f7"}">${habit.icon || "🎯"}</div>
        <div class="habit-info">
          <h3 class="habit-title">${escapeHtml(habit.title)}</h3>
          ${category ? `<span class="habit-category" style="color: ${category.color}">${category.icon} ${escapeHtml(category.name)}</span>` : ""}
        </div>
        <div class="habit-actions">
          <button class="habit-action-btn" data-habit-toggle="${habit.id}" aria-label="${completedToday ? "لغو انجام" : "انجام شد"}">${completedToday ? "✅" : "➕"}</button>
          <button class="habit-action-btn" data-habit-edit="${habit.id}" aria-label="ویرایش">✏️</button>
          <button class="habit-action-btn archive" data-habit-archive="${habit.id}" aria-label="${habit.archived ? "بازگردانی" : "بایگانی"}">${habit.archived ? "📦" : "📁"}</button>
          <button class="habit-action-btn delete" data-habit-delete="${habit.id}" aria-label="حذف">🗑️</button>
        </div>
      </div>
      <div class="habit-stats">
        <div class="habit-stat"><span class="habit-stat-value">${toFa(streak)}</span><span class="habit-stat-label">استریک</span></div>
        <div class="habit-stat"><span class="habit-stat-value">${toFa(rate)}%</span><span class="habit-stat-label">نرخ انجام</span></div>
        <div class="habit-stat"><span class="habit-stat-value">${toFa(habit.targetCount || 1)}</span><span class="habit-stat-label">هدف روزانه</span></div>
      </div>
      <div class="habit-progress"><div class="habit-progress-bar" style="width: ${rate}%"></div></div>
      <div class="habit-repeat-info">${renderRepeatInfo(habit)}</div>
    </article>
  `;
}
