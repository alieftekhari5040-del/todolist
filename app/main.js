/* ============================================================
   نئوتسک — نقطه ورود اصلی (Main Entry Point)
   راه‌اندازی برنامه: بارگذاری داده‌ها، اتصال رویدادها، رندر
   ============================================================ */

import { store, actions, habitActions, selectors, habitSelectors, persistState, loadPersistedState } from "../store.js";
import { SELECTORS } from "../constants.js";
import { $ } from "../utils.js";

// رندر
import { renderStats, renderTodayDate, updateNavBadges } from "./render/stats.js";
import { renderTasks, renderFilterTabs, renderQuickFilters } from "./render/tasks.js";
import { renderHabits, renderHabitStats } from "./render/habits.js";
import { renderSidebarTasks, renderHabitSidebarFilters } from "./render/sidebar.js";
import { renderTaskModal } from "./render/taskModal.js";
import { closeTaskModal } from "./render/taskModal.js";
import { closeHabitModal } from "./render/habitModal.js";

// رویدادها
import { initUIEvents } from "./events/ui.js";
import { initTaskListEvents } from "./events/taskList.js";
import { initTaskModalEvents } from "./events/taskModal.js";
import { initHabitModalEvents } from "./events/habitModal.js";
import { initSidebarEvents } from "./events/sidebar.js";

/** رندر کامل رابط کاربری از روی استور */
export function renderAll() {
  renderTodayDate();
  renderStats();
  updateNavBadges();

  // تسک‌ها
  renderSidebarTasks();
  renderFilterTabs();
  renderQuickFilters();
  renderTasks();

  // عادت‌ها
  renderHabitSidebarFilters();
  renderHabitStats();
  renderHabits();
}

/** همگام‌سازی ظاهر ناوبری با state (تب فعال و بخش‌های قابل مشاهده) */
function syncNavUI() {
  const state = store.getState();
  const isHabits = state.navTab === "habits";

  document.querySelectorAll(SELECTORS.navTabs).forEach((btn) => {
    const active = btn.dataset.view === state.navTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active);
  });

  const tasksContent = $(SELECTORS.tasksContent);
  const habitsContent = $(SELECTORS.habitsContent);
  const sidebarTasks = $(SELECTORS.sidebarTasks);
  const sidebarHabits = $(SELECTORS.sidebarHabits);

  if (tasksContent) tasksContent.hidden = isHabits;
  if (habitsContent) habitsContent.hidden = !isHabits;
  if (sidebarTasks) sidebarTasks.hidden = isHabits;
  if (sidebarHabits) sidebarHabits.hidden = !isHabits;
}

/** میان‌برهای صفحه‌کلید */
function handleKeydown(e) {
  const typingIn = (target) =>
    target &&
    (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);

  // Esc — بستن مودال‌ها
  if (e.key === "Escape") {
    const taskModal = $(SELECTORS.taskModal);
    const habitModal = $(SELECTORS.habitModal);
    if (taskModal?.classList.contains("open")) closeTaskModal();
    if (habitModal?.classList.contains("open")) closeHabitModal();
    return;
  }

  // / — فوکوس روی جستجوی تسک
  if (e.key === "/" && !typingIn(e.target)) {
    e.preventDefault();
    $(SELECTORS.searchInput)?.focus();
    return;
  }

  // N — باز کردن مودال تسک جدید
  if ((e.key === "n" || e.key === "N") && !e.ctrlKey && !e.metaKey && !e.altKey && !typingIn(e.target)) {
    e.preventDefault();
    renderTaskModal(null);
  }
}

/** راه‌اندازی برنامه */
function init() {
  // بارگذاری داده‌های ذخیره‌شده
  const persisted = loadPersistedState();
  const { tasks, habits, categories, view } = persisted;
  if (tasks.length > 0 || habits.length > 0 || categories.length > 0 || Object.keys(view).length > 0) {
    store.setState(actions.hydrate(store.getState(), { tasks, habits, categories, view }));
  }

  // ذخیره‌ی خودکار + رندر خودکار روی هر تغییر state
  let renderScheduled = false;
  store.subscribe(() => {
    persistState(store.getState());
    if (renderScheduled) return;
    renderScheduled = true;
    const scheduleRender = () => {
      renderScheduled = false;
      renderAll();
    };
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(scheduleRender);
    } else {
      scheduleRender();
    }
  });

  // رندر اولیه
  syncNavUI();
  renderAll();

  // اتصال رویدادها
  initUIEvents();
  initTaskListEvents();
  initTaskModalEvents();
  initHabitModalEvents();
  initSidebarEvents();

  // میان‌برهای صفحه‌کلید
  document.addEventListener("keydown", handleKeydown);

  // API اشکال‌زدایی در کنسول
  window.Neotask = {
    store,
    actions,
    habitActions,
    selectors,
    habitSelectors,
    persistState,
    loadPersistedState,
    renderAll,
  };

  console.log("🚀 نئوتسک با موفقیت راه‌اندازی شد!");
}

// راه‌اندازی
init();
