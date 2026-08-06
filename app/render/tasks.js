/* ============================================================
   نئوتسک — رندر تسک‌ها (Tasks Rendering)
   ============================================================ */

import { store, selectors } from "../../store.js";
import { SELECTORS, PRIORITY_META, MESSAGES, FILTER_TABS, QUICK_FILTERS } from "../../constants.js";
import { $, escapeHtml, toFa, formatPriorityLabel, subtaskStats, renderSubtasksPreview, dueStatusClass, formatDueLabel } from "../../utils.js";

/** رندر لیست تسک‌ها */
export function renderTasks() {
  const state = store.getState();
  const tasks = selectors.getVisibleTasks(state);

  const taskList = $(SELECTORS.taskList);
  const taskCountBadge = $(SELECTORS.taskCountBadge);
  const sectionTitle = $(SELECTORS.sectionTitle);
  const emptyState = $(SELECTORS.emptyState);
  const emptyTitle = $(SELECTORS.emptyTitle);
  const emptyDesc = $(SELECTORS.emptyDesc);

  if (!taskList) return;

  if (taskCountBadge) taskCountBadge.textContent = toFa(tasks.length);

  // عنوان بخش
  if (sectionTitle) {
    let title = "همه تسک‌ها";
    if (state.categoryFilter) {
      const cat = state.categories.find((c) => c.id === state.categoryFilter);
      title = cat ? `${cat.icon} ${cat.name}` : "همه تسک‌ها";
    } else if (state.quickFilter === "today") title = "📅 تسک‌های امروز";
    else if (state.quickFilter === "upcoming") title = "🗓️ تسک‌های آینده";
    else if (state.quickFilter === "overdue") title = "⚠️ تسک‌های عقب افتاده";
    else if (state.quickFilter === "high") title = "🔴 اولویت بالا";
    else if (state.filter === "completed") title = "✅ انجام شده";
    else if (state.filter === "active") title = "⏳ در انتظار";
    if (state.focusMode) title = "🎯 حالت فوکوس";
    sectionTitle.textContent = title;
  }

  // حالت خالی
  if (tasks.length === 0) {
    taskList.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    if (state.searchQuery) {
      if (emptyTitle) emptyTitle.textContent = MESSAGES.noResultsTitle;
      if (emptyDesc) emptyDesc.textContent = MESSAGES.noResultsDesc(state.searchQuery);
    } else if (state.categoryFilter || state.quickFilter !== "all" || state.filter !== "all" || state.focusMode) {
      if (emptyTitle) emptyTitle.textContent = MESSAGES.filteredEmptyTitle;
      if (emptyDesc) emptyDesc.textContent = MESSAGES.filteredEmptyDesc;
    } else {
      if (emptyTitle) emptyTitle.textContent = MESSAGES.emptyTitle;
      if (emptyDesc) emptyDesc.textContent = MESSAGES.emptyDesc;
    }
    return;
  }

  if (emptyState) emptyState.hidden = true;

  // کش دسته‌ها برای جستجوی O(1)
  const catMap = new Map(state.categories.map((c) => [c.id, c]));

  taskList.innerHTML = tasks
    .map((task) => renderTaskItem(task, catMap))
    .join("");
}

/** رندر یک آیتم تسک */
function renderTaskItem(task, catMap) {
  const cat = catMap.get(task.categoryId);
  const subs = subtaskStats(task);
  const isCompleted = task.completed;

  return `
    <li class="task-item ${isCompleted ? "completed-task" : ""}" data-priority="${task.priority || "medium"}"
        draggable="true" data-task-id="${task.id}">
      <button class="drag-handle" title="جابه‌جایی" aria-label="جابه‌جایی تسک">⠿</button>

      <button class="task-checkbox ${isCompleted ? "checked" : ""}"
              data-toggle-task="${task.id}"
              aria-label="${isCompleted ? "بازگردانی" : "تکمیل"} تسک">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><path d="M20 6L9 17l-5-5"/></svg>
      </button>

      <div class="task-content">
        <div class="task-title ${isCompleted ? "completed" : ""}" data-toggle-task="${task.id}">
          <span>${escapeHtml(task.title)}</span>
          <span class="priority-badge ${task.priority || "medium"}">${formatPriorityLabel(task.priority, PRIORITY_META)}</span>
          ${task.repeat && task.repeat !== "none" ? `<span class="repeat-badge">🔄 ${task.repeat === "daily" ? "روزانه" : "هفتگی"}</span>` : ""}
        </div>

        <div class="task-subtitle">
          ${cat ? `<span class="tag"><span class="dot" style="background:${cat.color};box-shadow:0 0 6px ${cat.color}"></span>${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</span>` : ""}
          ${task.dueDate ? `<span class="due-date ${dueStatusClass(task)}">${escapeHtml(formatDueLabel(task))}</span>` : ""}
          ${subs.total > 0 ? `<span class="tag">📋 ${toFa(subs.total)} زیرتسک</span>` : ""}
        </div>

        ${task.notes ? `<div class="task-notes-preview">${escapeHtml(task.notes)}</div>` : ""}
        ${renderSubtasksPreview(task)}
      </div>

      <div class="task-actions">
        <button class="task-action-btn edit" data-edit-task="${task.id}" title="ویرایش">✏️</button>
        <button class="task-action-btn delete" data-del-task="${task.id}" title="حذف">🗑️</button>
      </div>
    </li>
  `;
}

/** رندر تب‌های فیلتر وضعیت */
export function renderFilterTabs() {
  const state = store.getState();
  const container = $(SELECTORS.filterTabs);
  if (!container) return;

  container.innerHTML = FILTER_TABS.map(
    (f) => `
    <button class="filter-tab ${state.filter === f.id ? "active" : ""}" data-filter-tab="${f.id}" role="tab" aria-selected="${state.filter === f.id}">
      ${escapeHtml(f.label)}
    </button>
  `
  ).join("");
}

/** رندر فیلترهای سریع */
export function renderQuickFilters() {
  const state = store.getState();
  const counts = selectors.getQuickFilterCounts(state);
  const container = $(SELECTORS.quickFilters);
  if (!container) return;

  container.innerHTML = QUICK_FILTERS.map(
    (f) => `
    <li>
      <div class="filter-item ${state.quickFilter === f.id ? "active" : ""}" data-quick-filter="${f.id}">
        <span class="filter-label">${escapeHtml(f.label)}</span>
        <span class="filter-count">${toFa(counts[f.id])}</span>
      </div>
    </li>
  `
  ).join("");
}
