/* ============================================================
   نئوتسک — رندر آمار (Stats Rendering)
   ============================================================ */

import { store, selectors, habitSelectors } from "../../store.js";
import { SELECTORS, CIRCUMFERENCE, TOAST_DEFAULTS, MESSAGES } from "../../constants.js";
import { $, toFa, dueStatusClass, formatDueLabel, formatPriorityLabel } from "../../utils.js";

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
  if (percentEl) percentEl.textContent = toFa(stats.percent);

  // حلقه پیشرفت
  if (progressRing) {
    const offset = CIRCUMFERENCE * (1 - stats.percent / 100);
    progressRing.style.strokeDashoffset = offset;
  }

  // نوار پیشرفت پایین
  if (bottomProgressText) bottomProgressText.textContent = `${toFa(stats.done)} / ${toFa(stats.total)}`;
  if (bottomProgressBar) bottomProgressBar.style.width = `${stats.percent}%`;

  // آمار عادت‌ها در نویگیشن
  renderHabitBadges(state);
}

/** رندر آمار عادت‌ها در نویگیشن */
function renderHabitBadges(state) {
  const tasksBadge = $("#tasksBadge");
  const habitsBadge = $("#habitsBadge");

  if (tasksBadge) tasksBadge.textContent = toFa(state.tasks?.length || 0);

  const habitStats = habitSelectors.getHabitStats(state);
  if (habitsBadge) habitsBadge.textContent = toFa(habitStats.total);
}