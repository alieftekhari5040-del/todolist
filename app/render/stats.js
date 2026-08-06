/* ============================================================
   نئوتسک — رندر آمار (Stats Rendering)
   ============================================================ */

import { store, selectors, habitSelectors } from "../../store.js";
import { SELECTORS, CIRCUMFERENCE } from "../../constants.js";
import { $, toFa } from "../../utils.js";

/** رندر تاریخ امروز در هدر */
export function renderTodayDate() {
  const el = $(SELECTORS.todayDate);
  if (!el) return;
  el.textContent = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

/** رندر آمار تسک‌ها */
export function renderStats() {
  const state = store.getState();
  const stats = selectors.getStats(state);

  const totalEl = $(SELECTORS.statTotal);
  const doneEl = $(SELECTORS.statDone);
  const pendingEl = $(SELECTORS.statPending);
  const overdueEl = $(SELECTORS.statOverdue);
  const percentEl = $(SELECTORS.statPercent);
  const progressRing = $(SELECTORS.progressRing);
  const bottomProgressText = $(SELECTORS.bottomProgressText);
  const bottomProgressBar = $(SELECTORS.bottomProgressBar);

  if (totalEl) totalEl.textContent = toFa(stats.total);
  if (doneEl) doneEl.textContent = toFa(stats.done);
  if (pendingEl) pendingEl.textContent = toFa(stats.pending);
  if (overdueEl) overdueEl.textContent = toFa(stats.overdue);
  if (percentEl) percentEl.textContent = `${toFa(stats.percent)}٪`;

  // حلقه‌ی پیشرفت
  if (progressRing) {
    const offset = CIRCUMFERENCE - (stats.percent / 100) * CIRCUMFERENCE;
    progressRing.style.strokeDashoffset = offset;
    progressRing.style.stroke =
      stats.percent === 100
        ? "var(--neon-green)"
        : stats.percent > 50
          ? "var(--neon-cyan)"
          : "var(--neon-purple)";
  }

  // نوار پیشرفت پایین
  if (bottomProgressText) bottomProgressText.textContent = `${toFa(stats.percent)}٪`;
  if (bottomProgressBar) bottomProgressBar.style.width = `${stats.percent}%`;
}

/** آپدیت بایج‌های نویگیشن */
export function updateNavBadges() {
  const state = store.getState();
  const tasksBadge = $(SELECTORS.tasksBadge);
  const habitsBadge = $(SELECTORS.habitsBadge);

  if (tasksBadge) tasksBadge.textContent = toFa(selectors.getVisibleTasks(state).length);
  if (habitsBadge) habitsBadge.textContent = toFa(habitSelectors.getHabitStats(state).dueToday);
}
