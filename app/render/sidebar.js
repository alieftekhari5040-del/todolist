/* ============================================================
   نئوتسک — رندر سایدبار (Sidebar Rendering)
   ============================================================ */

import { store, selectors, habitSelectors, actions } from "../../store.js";
import { SELECTORS, HABIT_REPEAT_OPTIONS, WEEK_DAYS } from "../../constants.js";
import { $, $$, escapeHtml, toFa, toPersianDateFull, isHabitDueOnDate, calculateStreak, calculateCompletionRate, toLocalDateStr } from "../../utils.js";

/** رندر سایدبار تسک‌ها */
export function renderSidebarTasks() {
  const sidebarTasks = $("#sidebarTasks");
  if (!sidebarTasks) return;

  const state = store.getState();
  const categories = state.categories;
  const tasks = state.tasks;

  // گروه‌بندی تسک‌ها بر اساس دسته
  const tasksByCategory = {};
  tasks.forEach((task) => {
    const catId = task.categoryId || "uncategorized";
    if (!tasksByCategory[catId]) tasksByCategory[catId] = [];
    tasksByCategory[catId].push(task);
  });

  let html = "";
  categories.forEach((cat) => {
    const catTasks = tasksByCategory[cat.id] || [];
    const activeCount = catTasks.filter((t) => !t.completed).length;
    html += `
      <div class="sidebar-category" data-category-id="${cat.id}">
        <div class="sidebar-category-header">
          <span class="sidebar-category-icon" style="color: ${cat.color}">${cat.icon}</span>
          <span class="sidebar-category-name">${escapeHtml(cat.name)}</span>
          <span class="sidebar-category-count">${toFa(activeCount)}</span>
        </div>
      </div>
    `;
  });

  // دسته‌بندی نشده
  const uncategorizedTasks = tasksByCategory.uncategorized || [];
  const uncategorizedActive = uncategorizedTasks.filter((t) => !t.completed).length;
  if (uncategorizedTasks.length > 0) {
    html += `
      <div class="sidebar-category" data-category-id="uncategorized">
        <div class="sidebar-category-header">
          <span class="sidebar-category-icon">📁</span>
          <span class="sidebar-category-name">دسته‌بندی نشده</span>
          <span class="sidebar-category-count">${toFa(uncategorizedActive)}</span>
        </div>
      </div>
    `;
  }

  sidebarTasks.innerHTML = html;
}

/** رندر سایدبار عادت‌ها */
export function renderSidebarHabits() {
  const sidebarHabits = $("#sidebarHabits");
  if (!sidebarHabits) return;

  const state = store.getState();
  const habits = state.habits.filter((h) => !h.archived);

  if (habits.length === 0) {
    sidebarHabits.innerHTML = `<div class="sidebar-empty">هیچ فعالیتی وجود ندارد</div>`;
    return;
  }

  sidebarHabits.innerHTML = habits.map((habit) => {
    const streak = habit.currentStreak || 0;
    const completedToday = habit.completions?.some((c) => c.split("T")[0] === toLocalDateStr(new Date())) || false;
    const category = habit.categoryId
      ? state.categories.find((c) => c.id === habit.categoryId)
      : null;

    return `
      <div class="sidebar-habit ${completedToday ? "completed" : ""}" data-habit-id="${habit.id}" style="--habit-color: ${habit.color || "#a855f7"}">
        <div class="sidebar-habit-main">
          <span class="sidebar-habit-icon" style="background: ${habit.color || "#a855f7"}">${habit.icon || "🎯"}</span>
          <div class="sidebar-habit-info">
            <span class="sidebar-habit-title">${escapeHtml(habit.title)}</span>
            ${category ? `<span class="sidebar-habit-category" style="color: ${category.color}">${category.icon} ${escapeHtml(category.name)}</span>` : ""}
          </div>
        </div>
        <div class="sidebar-habit-stats">
          <span class="sidebar-habit-streak">🔥 ${toFa(streak)}</span>
        </div>
      </div>
    `;
  }).join("");
}

/** رندر فیلترهای عادت در سایدبار */
export function renderHabitSidebarFilters() {
  const habitFilterTabs = $$(".habit-filter-tab");
  const habitCategoryFilter = $("#habitCategoryFilter");
  const habitSortSelect = $("#habitSortSelect");
  const viewModeBtns = $$(".view-mode-btn");

  const state = store.getState();

  // تب‌های فیلتر
  habitFilterTabs.forEach((btn) => {
    const isActive = btn.dataset.filter === state.habitFilter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  // فیلتر دسته
  if (habitCategoryFilter) {
    const categories = state.categories;
    habitCategoryFilter.innerHTML = `<option value="">همه دسته‌ها</option>` + categories.map(
      (c) => `<option value="${c.id}" ${c.id === state.habitCategoryFilter ? "selected" : ""}>${c.icon} ${c.name}</option>`
    ).join("");
  }

  // مرتب‌سازی
  if (habitSortSelect) {
    const sortOptions = [
      { value: "title", label: "عنوان" },
      { value: "streak", label: "استریک" },
      { value: "rate", label: "نرخ انجام" },
      { value: "created", label: "تاریخ ایجاد" },
    ];
    habitSortSelect.innerHTML = sortOptions.map(
      (opt) => `<option value="${opt.value}" ${state.habitSortBy === opt.value ? "selected" : ""}>${opt.label}</option>`
    ).join("");
  }

  // حالت نمایش
  viewModeBtns.forEach((btn) => {
    const isActive = btn.dataset.mode === state.habitViewMode;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive);
  });
}