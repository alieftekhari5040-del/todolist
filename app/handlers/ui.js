/* ============================================================
   نئوتسک — هندلرهای UI (UI Handlers)
   ============================================================ */

import { store, actions } from "../../store.js";
import { SELECTORS, FILTER_TABS, QUICK_FILTERS, SORT_OPTIONS, MESSAGES } from "../../constants.js";
import { $, $$, escapeHtml, toFa, showToast, todayStr, formatDueLabel, formatPriorityLabel, dueStatusClass, genId } from "../../utils.js";
import { renderTasks, renderFilterTabs, renderQuickFilters, renderSortOptions, renderCategoryOptions, renderSubtaskInputs, addModalSubtask, deleteModalSubtask, updateModalSubtask } from "../render/tasks.js";
import { renderHabits, renderHabitSidebarFilters } from "../render/habits.js";
import { renderSidebarTasks, renderSidebarHabits } from "../render/sidebar.js";
import { renderStats } from "../render/stats.js";
import { renderAll } from "../main.js";

/** تغییر تب ناوبری (تسک‌ها/عادت‌ها) */
export function handleNavTabChange(tab) {
  const state = store.getState();
  const result = actions.setNavTab(state, tab);
  store.setState(result);
  updateNavTabs(tab);
  renderAll();
}

/** به‌روزرسانی تب‌های ناوبری */
function updateNavTabs(activeTab) {
  $$(".nav-tab").forEach((btn) => {
    const isActive = btn.dataset.tab === activeTab;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  const tasksContent = $("#tasksContent");
  const habitsContent = $("#habitsContent");
  if (tasksContent) tasksContent.style.display = activeTab === "tasks" ? "block" : "none";
  if (habitsContent) habitsContent.style.display = activeTab === "habits" ? "block" : "none";
}

/** تغییر فیلتر وضعیت تسک */
export function handleFilterChange(filter) {
  const state = store.getState();
  const result = actions.setFilter(state, filter);
  store.setState(result);
  renderFilterTabs();
  renderTasks();
  renderStats();
}

/** تغییر فیلتر سریع */
export function handleQuickFilterChange(quickFilter) {
  const state = store.getState();
  const result = actions.setQuickFilter(state, quickFilter);
  store.setState(result);
  renderQuickFilters();
  renderTasks();
  renderStats();
}

/** تغییر مرتب‌سازی تسک‌ها */
export function handleSortChange(sortBy) {
  const state = store.getState();
  const result = actions.setSortBy(state, sortBy);
  store.setState(result);
  renderTasks();
}

/** تغییر دسته‌بندی تسک‌ها */
export function handleCategoryFilterChange(categoryId) {
  const state = store.getState();
  const result = actions.setCategoryFilter(state, categoryId || null);
  store.setState(result);
  renderTasks();
  renderStats();
}

/** جستجوی تسک‌ها */
export function handleSearch(query) {
  const state = store.getState();
  const result = actions.setSearchQuery(state, query);
  store.setState(result);
  renderTasks();
  renderStats();
}

/** تغییر فیلتر عادت‌ها */
export function handleHabitFilterChange(filter) {
  const state = store.getState();
  const result = habitActions.setHabitFilter(state, filter);
  store.setState(result);
  renderHabitSidebarFilters();
  renderHabits();
}

/** تغییر دسته‌بندی عادت‌ها */
export function handleHabitCategoryFilterChange(categoryId) {
  const state = store.getState();
  const result = habitActions.setHabitCategoryFilter(state, categoryId || null);
  store.setState(result);
  renderHabitSidebarFilters();
  renderHabits();
}

/** تغییر مرتب‌سازی عادت‌ها */
export function handleHabitSortChange(sortBy) {
  const state = store.getState();
  const result = habitActions.setHabitSortBy(state, sortBy);
  store.setState(result);
  renderHabits();
}

/** تغییر حالت نمایش عادت‌ها */
export function handleHabitViewModeChange(mode) {
  const state = store.getState();
  const result = habitActions.setHabitViewMode(state, mode);
  store.setState(result);
  renderHabitSidebarFilters();
  renderHabits();
}

/** تغییر حالت تمرکز */
export function handleFocusModeToggle() {
  const state = store.getState();
  const result = actions.setFocusMode(state, !state.focusMode);
  store.setState(result);

  const focusModeBtn = $(SELECTORS.focusModeBtn);
  if (focusModeBtn) {
    focusModeBtn.classList.toggle("active", result.focusMode);
    focusModeBtn.setAttribute("aria-pressed", result.focusMode);
  }

  document.body.classList.toggle("focus-mode", result.focusMode);
  showToast(result.focusMode ? MESSAGES.focusModeOn : MESSAGES.focusModeOff, "info");
}

/** ذخیره و رندر مجدد */
function persistAndRender() {
  renderAll();
}