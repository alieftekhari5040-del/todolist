/* ============================================================
   نئوتسک — نقطه ورود اصلی (Main Entry Point) - Part 1
   ============================================================ */

import { store, persistState } from "../store.js";
import { SELECTORS } from "../constants.js";
import { $, toPersianDateFull } from "../utils.js";

// Import render modules
import { renderStats } from "./render/stats.js";
import {
  renderTasks,
  renderFilterTabs,
  renderQuickFilters,
  renderSortOptions,
} from "./render/tasks.js";
import { renderHabits, renderHabitSidebarFilters } from "./render/habits.js";
import { renderSidebarTasks, renderSidebarHabits } from "./render/sidebar.js";

// Import handlers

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
