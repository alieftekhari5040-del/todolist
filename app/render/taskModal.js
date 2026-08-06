/* ============================================================
   نئوتسک — رندر مودال تسک
   ============================================================ */

import { store } from "../../store.js";
import { SELECTORS } from "../../constants.js";
import { $, escapeHtml, genId } from "../../utils.js";

let modalSubtasks = [];
let editingId = null;

/** رندر گزینه‌های دسته در مودال */
export function renderCategoryOptions(selectEl) {
  if (!selectEl) return;
  const state = store.getState();
  const currentValue = selectEl.value;
  selectEl.innerHTML =
    `<option value="">بدون دسته</option>` +
    state.categories
      .map(
        (c) =>
          `<option value="${c.id}" ${c.id === currentValue ? "selected" : ""}>${c.icon} ${c.name}</option>`
      )
      .join("");
}

/** رندر فیلدهای زیرتسک در مودال */
export function renderSubtaskInputs() {
  const subtaskInputs = $(SELECTORS.subtaskInputs);
  if (!subtaskInputs) return;

  subtaskInputs.innerHTML = modalSubtasks
    .map(
      (sub, index) => `
    <div class="subtask-input-row" data-index="${index}">
      <input type="text" class="subtask-input" value="${escapeHtml(sub.text)}" data-subtask-index="${index}" placeholder="زیرتسک">
      <button type="button" class="icon-btn danger" data-del-subtask="${index}" aria-label="حذف زیرتسک">🗑️</button>
    </div>
  `
    )
    .join("");
}

/** رندر مودال تسک */
export function renderTaskModal(task = null) {
  const modalTitle = $(SELECTORS.modalTitle);
  const taskId = $(SELECTORS.taskId);
  const taskTitle = $(SELECTORS.taskTitle);
  const taskNotes = $(SELECTORS.taskNotes);
  const taskPriority = $(SELECTORS.taskPriority);
  const taskCategory = $(SELECTORS.taskCategory);
  const taskDueDate = $(SELECTORS.taskDueDate);
  const taskDueTime = $(SELECTORS.taskDueTime);
  const taskRepeat = $(SELECTORS.taskRepeat);
  const modalSubmit = $(SELECTORS.modalSubmit);
  const subtaskNewInput = $(SELECTORS.subtaskNewInput);

  if (!modalTitle) return;

  if (task) {
    editingId = task.id;
    modalTitle.textContent = "ویرایش تسک";
    modalSubmit.textContent = "ذخیره تغییرات";
    taskId.value = task.id;
    taskTitle.value = task.title;
    taskNotes.value = task.notes || "";
    taskPriority.value = task.priority || "medium";
    taskCategory.value = task.categoryId || "";
    taskDueDate.value = task.dueDate || "";
    taskDueTime.value = task.dueTime || "";
    taskRepeat.value = task.repeat || "none";
    modalSubtasks = [...(task.subtasks || [])];
  } else {
    editingId = null;
    modalTitle.textContent = "تسک جدید";
    modalSubmit.textContent = "افزودن تسک";
    taskId.value = "";
    taskTitle.value = "";
    taskNotes.value = "";
    taskPriority.value = "medium";
    taskCategory.value = "";
    taskDueDate.value = "";
    taskDueTime.value = "";
    taskRepeat.value = "none";
    modalSubtasks = [];
  }

  renderCategoryOptions(taskCategory);
  renderSubtaskInputs();
  if (subtaskNewInput) subtaskNewInput.value = "";
}

/** افزودن زیرتسک در مودال */
export function addModalSubtask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  modalSubtasks.push({ id: genId(), text: trimmed, done: false });
  renderSubtaskInputs();
}

/** حذف زیرتسک در مودال */
export function deleteModalSubtask(index) {
  modalSubtasks.splice(index, 1);
  renderSubtaskInputs();
}

/** به‌روزرسانی متن زیرتسک در مودال */
export function updateModalSubtask(index, text) {
  if (modalSubtasks[index]) {
    modalSubtasks[index].text = text.trim();
  }
}

/** دریافت زیرتسک‌های مودال */
export function getModalSubtasks() {
  return modalSubtasks;
}

/** تنظیم شناسه در حال ویرایش */
export function setEditingId(id) {
  editingId = id;
}

/** دریافت شناسه در حال ویرایش */
export function getEditingId() {
  return editingId;
}
