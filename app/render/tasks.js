/* ============================================================
   نئوتسک — رندر تسک‌ها (Tasks Rendering)
   ============================================================ */

import { store, selectors } from "../../store.js";
import { SELECTORS, PRIORITY_META, MESSAGES, FILTER_TABS, QUICK_FILTERS, SORT_OPTIONS } from "../../constants.js";
import { $, escapeHtml, toFa, formatPriorityLabel, subtaskStats, renderSubtasksPreview, dueStatusClass, formatDueLabel, genId } from "../../utils.js";

let modalSubtasks = [];
let editingId = null;

/** رندر لیست تسک‌ها */
export function renderTasks() {
  const state = store.getState();
  const tasks = selectors.getVisibleTasks(state);
  const taskList = $(SELECTORS.taskList);
  const emptyState = $(SELECTORS.emptyState);
  const emptyTitle = $(SELECTORS.emptyTitle);
  const emptyDesc = $(SELECTORS.emptyDesc);
  const sectionTitle = $(SELECTORS.sectionTitle);
  const taskCountBadge = $(SELECTORS.taskCountBadge);

  if (!taskList) return;

  // عنوان بخش
  const filterLabels = {
    all: "همه تسک‌ها",
    active: "تسک‌های در انتظار",
    completed: "تسک‌های انجام شده",
  };
  if (sectionTitle) {
    const quickFilter = state.quickFilter;
    const categoryFilter = state.categoryFilter;
    let title = filterLabels[state.filter] || "تسک‌ها";
    if (quickFilter && quickFilter !== "all") {
      const qf = QUICK_FILTERS.find((f) => f.id === quickFilter);
      if (qf) title = qf.label;
    }
    if (categoryFilter) {
      const cat = state.categories.find((c) => c.id === categoryFilter);
      if (cat) title = `دسته: ${cat.name}`;
    }
    sectionTitle.textContent = title;
  }

  // شمارش
  if (taskCountBadge) taskCountBadge.textContent = toFa(tasks.length);

  if (tasks.length === 0) {
    taskList.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    if (emptyTitle) emptyTitle.textContent = state.searchQuery ? MESSAGES.noResultsTitle : MESSAGES.emptyTitle;
    if (emptyDesc) emptyDesc.textContent = state.searchQuery ? MESSAGES.noResultsDesc(state.searchQuery) : MESSAGES.emptyDesc;
    return;
  }

  if (emptyState) emptyState.style.display = "none";

  // رندر تسک‌ها
  taskList.innerHTML = tasks.map((task) => renderTaskItem(task)).join("");
}

/** رندر یک آیتم تسک */
function renderTaskItem(task) {
  const isOverdue = dueStatusClass(task) === "overdue";
  const isDueToday = dueStatusClass(task) === "due-today";
  const priorityMeta = PRIORITY_META[task.priority] || PRIORITY_META.medium;
  const { done, total } = subtaskStats(task);
  const subtasksHtml = renderSubtasksPreview(task);

  const category = task.categoryId
    ? store.getState().categories.find((c) => c.id === task.categoryId)
    : null;

  return `
    <li class="task-item ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""} ${isDueToday ? "due-today" : ""} priority-${task.priority}" data-task-id="${task.id}">
      <div class="task-main">
        <label class="task-checkbox-wrapper">
          <input type="checkbox" class="task-checkbox" data-toggle-task="${task.id}" ${task.completed ? "checked" : ""} aria-label="تغییر وضعیت تسک">
          <span class="checkbox-custom"></span>
        </label>
        <div class="task-content">
          <h3 class="task-title ${task.completed ? "completed-text" : ""}">${escapeHtml(task.title)}</h3>
          <div class="task-meta">
            ${task.notes ? `<span class="task-notes">${escapeHtml(task.notes)}</span>` : ""}
            <div class="task-tags">
              ${category ? `<span class="task-category" style="--cat-color: ${category.color}">${category.icon} ${escapeHtml(category.name)}</span>` : ""}
              ${task.dueDate ? `<span class="task-due ${dueStatusClass(task)}">${formatDueLabel(task)}</span>` : ""}
              <span class="task-priority" style="color: ${priorityMeta.color}">${priorityMeta.emoji} ${priorityMeta.label}</span>
              ${task.repeat && task.repeat !== "none" ? `<span class="task-repeat">🔁 ${task.repeat}</span>` : ""}
            </div>
            ${total > 0 ? `<div class="subtasks-preview">${subtasksHtml}</div>` : ""}
          </div>
        </div>
        <div class="task-actions">
          <button class="icon-btn" data-edit-task="${task.id}" aria-label="ویرایش">✏️</button>
          <button class="icon-btn danger" data-del-task="${task.id}" aria-label="حذف">🗑️</button>
        </div>
      </div>
    </li>
  `;
}