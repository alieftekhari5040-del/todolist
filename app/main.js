/* ============================================================
   نئوتسک — نقطه ورود اصلی (Main Entry Point) - Part 1
   ============================================================ */

import { store, actions, habitActions, selectors, habitSelectors, persistState, loadPersistedState } from "../store.js";
import { SELECTORS, QUICK_FILTERS, FILTER_TABS, MESSAGES, CIRCUMFERENCE, WEEK_DAYS, HABIT_ICONS } from "../constants.js";
import { $, $$, escapeHtml, toFa, formatPriorityLabel, subtaskStats, renderSubtasksPreview, validateTaskForm, dueStatusClass, formatDueLabel, todayStr, genId, toPersianDateFull, getPersianDayOfWeek, showToast } from "../utils.js";

// Import render modules
import { renderStats } from "./render/stats.js";
import { renderTasks, renderFilterTabs, renderQuickFilters, renderSortOptions } from "./render/tasks.js";
import { renderHabits, renderHabitSidebarFilters } from "./render/habits.js";
import { renderHabitListItem, renderHabitWeekCalendar, renderRepeatInfo } from "./render/habitList.js";
import { renderHabitModal, updateRepeatPresets, updateWeekDaysVisibility, getSelectedRepeatDays, habitFormToObject } from "./render/habitModal.js";
import { renderTaskModal, renderCategoryOptions, renderSubtaskInputs, addModalSubtask, deleteModalSubtask, updateModalSubtask, getModalSubtasks, getEditingId, setEditingId } from "./render/taskModal.js";
import { renderSidebarTasks, renderSidebarHabits } from "./render/sidebar.js";

// Import handlers
import { handleQuickAdd, handleEditTask, handleDeleteTask, handleToggleTask, handleSaveTask, closeTaskModal } from "./handlers/tasks.js";
import { handleAddHabit, handleEditHabit, handleDeleteHabit, handleArchiveHabit, handleToggleHabit, handleSaveHabit, closeHabitModal, handleRepeatPresetChange, handleWeekDayToggle } from "./handlers/habits.js";
import { handleAddCategory, handleEditCategory, handleDeleteCategory } from "./handlers/categories.js";
import { downloadBackup, importBackup } from "./handlers/backup.js";
import { handleNavTabChange, handleFilterChange, handleQuickFilterChange, handleSortChange, handleCategoryFilterChange, handleSearch, handleHabitFilterChange, handleHabitCategoryFilterChange, handleHabitSortChange, handleHabitViewModeChange, handleFocusModeToggle } from "./handlers/ui.js";

/** متغیرهای سراسری */
let dragSource = null;
let isInitialized = false;

/** تابع اصلی رندر همه چیز */
export function renderAll() {
  const state = store.getState();

  // رندر تاریخ امروز
  const todayDate = $(SELECTORS.todayDate);
  if (todayDate) todayDate.textContent = toPersianDateFull(new Date());

  // رندر آمار
  renderStats();

  // رندر دسته‌ها
  renderSidebarTasks();

  // رندر فیلترها
  renderFilterTabs();
  renderQuickFilters();
  renderSortOptions();

  // رندر تسک‌ها
  renderTasks();

  // رندر عادت‌ها
  renderSidebarHabits();
  renderHabitSidebarFilters();
  renderHabits();

  // ذخیره‌سازی
  persistState(state);
}

/** ذخیره و رندر مجدد */
function persistAndRender() {
  const state = store.getState();
  persistState(state);
  renderAll();
}