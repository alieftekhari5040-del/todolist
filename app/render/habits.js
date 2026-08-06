/* ============================================================
   نئوتسک — رندر عادت‌ها (Habits Rendering)
   ============================================================ */

import { store, habitSelectors } from "../../store.js";
import { SELECTORS } from "../../constants.js";
import { $, escapeHtml, toFa, todayStr, toLocalDateStr, getPersianDayOfWeek } from "../../utils.js";
import { renderHabitListItem } from "./habitList.js";

/** رندر محتوای عادت‌ها بر اساس حالت نمایش */
export function renderHabits() {
  const state = store.getState();
  const viewMode = state.habitViewMode || "today";

  renderHabitStats(state);

  if (viewMode === "today") {
    renderTodayHabits(state);
  } else if (viewMode === "week") {
    renderWeekHabits(state);
  } else if (viewMode === "month") {
    renderMonthHabits(state);
  }
}

/** رندر عادت‌های امروز */
function renderTodayHabits(state) {
  const sectionTitle = $(SELECTORS.habitsSectionTitle);
  const weekCalendar = $(SELECTORS.habitWeekCalendar);
  const habitSection = $(SELECTORS.habitSection);
  const statsMini = $(SELECTORS.habitsStatsMini);
  const habitList = $(SELECTORS.habitList);
  const emptyState = $(SELECTORS.habitEmptyState);
  const emptyTitle = $(SELECTORS.habitEmptyTitle);
  const emptyDesc = $(SELECTORS.habitEmptyDesc);

  if (sectionTitle) sectionTitle.textContent = "عادت‌های امروز";
  if (weekCalendar) weekCalendar.hidden = true;
  if (habitSection) habitSection.hidden = false;

  const habits = habitSelectors.getTodayHabits(state);

  // آمار کوچک: «X از Y انجام شده»
  if (statsMini) {
    const completed = habits.filter((h) => h.isCompleted).length;
    statsMini.textContent = `${toFa(completed)} از ${toFa(habits.length)} انجام شده`;
  }

  if (habits.length === 0) {
    if (habitList) habitList.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    if (emptyTitle) emptyTitle.textContent = "امروز عادی است!";
    if (emptyDesc) emptyDesc.textContent = "هیچ عادتی برای امروز برنامه‌ریزی نشده. یک عادت اضافه کنید 🌱";
    return;
  }

  if (emptyState) emptyState.hidden = true;

  if (habitList) {
    habitList.innerHTML = habits.map((habit) => renderHabitListItem(habit)).join("");
  }
}

/** رندر نمای هفته (تقویم) */
function renderWeekHabits(state) {
  const sectionTitle = $(SELECTORS.habitsSectionTitle);
  const weekCalendar = $(SELECTORS.habitWeekCalendar);
  const habitSection = $(SELECTORS.habitSection);

  if (sectionTitle) sectionTitle.textContent = "برنامه هفتگی";
  if (weekCalendar) weekCalendar.hidden = false;
  if (habitSection) habitSection.hidden = true;

  const habits = state.habits.filter((h) => !h.archived);
  renderHabitWeekCalendar(habits);
}

/** رندر نمای ماهانه (لیست) */
function renderMonthHabits(state) {
  const sectionTitle = $(SELECTORS.habitsSectionTitle);
  const weekCalendar = $(SELECTORS.habitWeekCalendar);
  const habitSection = $(SELECTORS.habitSection);
  const habitList = $(SELECTORS.habitList);
  const emptyState = $(SELECTORS.habitEmptyState);

  if (sectionTitle) sectionTitle.textContent = "همه عادت‌ها";
  if (weekCalendar) weekCalendar.hidden = true;
  if (habitSection) habitSection.hidden = false;

  const habits = habitSelectors.getVisibleHabits(state);

  if (habits.length === 0) {
    if (habitList) habitList.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;
  if (habitList) habitList.innerHTML = habits.map((h) => renderHabitListItem(h)).join("");
}

/** رندر آمار عادت‌ها */
export function renderHabitStats() {
  const state = store.getState();
  const stats = habitSelectors.getHabitStats(state);

  const totalEl = $(SELECTORS.habitTotalStat);
  const streakEl = $(SELECTORS.habitStreakStat);
  const rateEl = $(SELECTORS.habitRateStat);
  const bestStreakEl = $(SELECTORS.habitBestStreakStat);

  // بهترین استریک (بدون spread برای سازگاری)
  let bestStreak = 0;
  for (const h of state.habits) {
    if (!h.archived && (h.bestStreak || 0) > bestStreak) {
      bestStreak = h.bestStreak || 0;
    }
  }

  if (totalEl) totalEl.textContent = toFa(stats.total);
  if (streakEl) streakEl.textContent = toFa(stats.avgStreak);
  if (rateEl) {
    const rate = stats.dueToday > 0 ? Math.round((stats.completedToday / stats.dueToday) * 100) : 0;
    rateEl.textContent = `${toFa(rate)}٪`;
  }
  if (bestStreakEl) bestStreakEl.textContent = toFa(bestStreak);
}

/** رندر تقویم هفته */
export function renderHabitWeekCalendar(habits) {
  const weekCalendar = $(SELECTORS.habitWeekCalendar);
  if (!weekCalendar) return;

  const today = new Date();
  const startOfWeek = new Date(today);
  const dayOfWeek = getPersianDayOfWeek(today);
  startOfWeek.setDate(today.getDate() - dayOfWeek); // شنبه

  const todayStrVal = todayStr();
  const dayNames = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

  // پیش‌فیلتر عادت‌ها برای هر روز هفته (گروه‌بندی O(n))
  const habitsByDay = new Array(7).fill(null).map(() => []);
  for (const h of habits) {
    for (const day of h.repeatDays || []) {
      if (day >= 0 && day < 7) habitsByDay[day].push(h);
    }
  }

  let html = '<div class="week-calendar-grid">';

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    const dateStr = toLocalDateStr(date);
    const isToday = dateStr === todayStrVal;

    const dayHabits = habitsByDay[i];
    let completedCount = 0;
    for (const h of dayHabits) {
      if (h.completions?.some((c) => c.startsWith(dateStr))) completedCount++;
    }

    html += `
      <div class="week-calendar-day ${isToday ? "today" : ""} ${completedCount > 0 && completedCount === dayHabits.length ? "completed" : ""}" data-date="${dateStr}">
        <span class="week-cal-day-name">${dayNames[i]}</span>
        <span class="week-cal-day-num">${toFa(date.getDate())}</span>
        <div class="week-cal-habits">
          ${dayHabits.slice(0, 3).map((h) => {
            const isDone = h.completions?.some((c) => c.startsWith(dateStr)) || false;
            return `<span class="week-cal-habit ${isDone ? "done" : ""}" style="background: ${h.color}" title="${escapeHtml(h.title)}">${escapeHtml(h.icon)}</span>`;
          }).join("")}
          ${dayHabits.length > 3 ? `<span class="week-cal-more">+${toFa(dayHabits.length - 3)}</span>` : ""}
        </div>
      </div>
    `;
  }
  html += "</div>";

  weekCalendar.innerHTML = html;
}
