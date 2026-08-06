/* ============================================================
   نئوتسک — هندلرهای UI (Navigation, Filters, Focus Mode)
   ============================================================ */

import { store, actions, habitActions } from "../../store.js";
import { SELECTORS, MESSAGES } from "../../constants.js";
import { $, $$, showToast } from "../../utils.js";

/** تغییر تب ناوبری (تسک‌ها / عادت‌ها) */
export function handleNavTabChange(tab) {
  if (tab !== "tasks" && tab !== "habits") return;

  const result = actions.setNavTab(store.getState(), tab);
  store.setState(result);

  // به‌روزرسانی ظاهر تب‌ها و نمایش/مخفی‌کردن بخش‌ها
  $$(SELECTORS.navTabs).forEach((btn) => {
    const isActive = btn.dataset.view === tab;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  const isHabits = tab === "habits";
  const tasksContent = $(SELECTORS.tasksContent);
  const habitsContent = $(SELECTORS.habitsContent);
  const sidebarTasks = $(SELECTORS.sidebarTasks);
  const sidebarHabits = $(SELECTORS.sidebarHabits);

  if (tasksContent) tasksContent.hidden = isHabits;
  if (habitsContent) habitsContent.hidden = !isHabits;
  if (sidebarTasks) sidebarTasks.hidden = isHabits;
  if (sidebarHabits) sidebarHabits.hidden = !isHabits;
}

/** تغییر فیلتر وضعیت تسک‌ها (همه / در انتظار / انجام شده) */
export function handleFilterChange(filter) {
  store.setState(actions.setFilter(store.getState(), filter));
}

/** تغییر فیلتر سریع */
export function handleQuickFilterChange(quickFilter) {
  store.setState(actions.setQuickFilter(store.getState(), quickFilter));
}

/** تغییر مرتب‌سازی تسک‌ها */
export function handleSortChange(sortBy) {
  store.setState(actions.setSortBy(store.getState(), sortBy));
}

/** تغییر فیلتر دسته‌بندی تسک‌ها */
export function handleCategoryFilterChange(categoryId) {
  store.setState(actions.setCategoryFilter(store.getState(), categoryId || null));
}

/** جستجوی تسک‌ها */
export function handleSearch(query) {
  store.setState(actions.setSearchQuery(store.getState(), query));
}

/** تغییر فیلتر عادت‌ها (همه / فعال / بایگانی) */
export function handleHabitFilterChange(filter) {
  store.setState(habitActions.setHabitFilter(store.getState(), filter));
}

/** تغییر فیلتر دسته‌بندی عادت‌ها */
export function handleHabitCategoryFilterChange(categoryId) {
  store.setState(habitActions.setHabitCategoryFilter(store.getState(), categoryId || null));
}

/** تغییر مرتب‌سازی عادت‌ها */
export function handleHabitSortChange(sortBy) {
  store.setState(habitActions.setHabitSortBy(store.getState(), sortBy));
}

/** تغییر حالت نمایش عادت‌ها (امروز / هفته / ماه) */
export function handleHabitViewModeChange(mode) {
  store.setState(habitActions.setHabitViewMode(store.getState(), mode));
}

/** تغییر حالت فوکوس */
export function handleFocusModeToggle() {
  const result = actions.toggleFocusMode(store.getState());
  store.setState(result);

  const focusModeBtn = $(SELECTORS.focusModeBtn);
  if (focusModeBtn) {
    focusModeBtn.classList.toggle("active", result.focusMode);
    focusModeBtn.setAttribute("aria-pressed", result.focusMode);
  }

  document.body.classList.toggle("focus-mode", result.focusMode);
  showToast(result.focusMode ? MESSAGES.focusModeOn : MESSAGES.focusModeOff, "info");
}
