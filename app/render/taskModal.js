/* ============================================================
   نئوتسک — رندر مودال تسک (Task Modal)
   مدیریت باز/بسته‌شدن مودال، فرم و زیرتسک‌ها
   ============================================================ */

import { SELECTORS } from "../../constants.js";
import { $, escapeHtml, genId } from "../../utils.js";
import { renderCategoryOptions } from "./sidebar.js";

let modalSubtasks = [];
let editingId = null;

/** باز کردن مودال تسک (جدید یا ویرایش) */
export function renderTaskModal(task = null) {
  editingId = task ? task.id : null;
  modalSubtasks = [];

  const taskForm = $(SELECTORS.taskForm);
  if (taskForm) taskForm.reset();

  const subtaskInputs = $(SELECTORS.subtaskInputs);
  if (subtaskInputs) subtaskInputs.innerHTML = "";

  const modalTitle = $(SELECTORS.modalTitle);
  const modalSubmit = $(SELECTORS.modalSubmit);
  const taskId = $(SELECTORS.taskId);
  const taskTitle = $(SELECTORS.taskTitle);
  const taskNotes = $(SELECTORS.taskNotes);
  const taskPriority = $(SELECTORS.taskPriority);
  const taskCategory = $(SELECTORS.taskCategory);
  const taskDueDate = $(SELECTORS.taskDueDate);
  const taskDueTime = $(SELECTORS.taskDueTime);
  const taskRepeat = $(SELECTORS.taskRepeat);

  // گزینه‌های دسته از استور
  renderCategoryOptions(taskCategory);

  if (task) {
    if (modalTitle) modalTitle.textContent = "ویرایش تسک";
    if (modalSubmit) modalSubmit.textContent = "ذخیره تغییرات";
    if (taskId) taskId.value = task.id;
    if (taskTitle) taskTitle.value = task.title;
    if (taskNotes) taskNotes.value = task.notes || "";
    if (taskPriority) taskPriority.value = task.priority || "medium";
    if (taskCategory) taskCategory.value = task.categoryId || "";
    if (taskDueDate) taskDueDate.value = task.dueDate || "";
    if (taskDueTime) taskDueTime.value = task.dueTime || "";
    if (taskRepeat) taskRepeat.value = task.repeat || "none";
    modalSubtasks = (task.subtasks || []).map((s) => ({ ...s }));
  } else {
    if (modalTitle) modalTitle.textContent = "تسک جدید";
    if (modalSubmit) modalSubmit.textContent = "افزودن تسک";
    if (taskId) taskId.value = "";
    if (taskTitle) taskTitle.value = "";
    if (taskNotes) taskNotes.value = "";
    if (taskPriority) taskPriority.value = "medium";
    if (taskCategory) taskCategory.value = "";
    if (taskDueDate) taskDueDate.value = "";
    if (taskDueTime) taskDueTime.value = "";
    if (taskRepeat) taskRepeat.value = "none";
  }

  renderModalSubtasks();
  openTaskModal();
  setTimeout(() => taskTitle?.focus(), 100);
}

/** باز کردن پوشش مودال */
export function openTaskModal() {
  const taskModal = $(SELECTORS.taskModal);
  if (!taskModal) return;
  taskModal.classList.add("open");
  taskModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

/** بستن مودال */
export function closeTaskModal() {
  const taskModal = $(SELECTORS.taskModal);
  if (taskModal) {
    taskModal.classList.remove("open");
    taskModal.setAttribute("aria-hidden", "true");
  }
  document.body.style.overflow = "";
  editingId = null;
}

/** رندر زیرتسک‌ها در مودال */
export function renderModalSubtasks() {
  const subtaskInputs = $(SELECTORS.subtaskInputs);
  if (!subtaskInputs) return;

  subtaskInputs.innerHTML = modalSubtasks
    .map(
      (s, i) => `
    <div class="subtask-chip" data-index="${i}">
      <span style="${s.done ? "text-decoration:line-through;opacity:0.6" : ""}">${escapeHtml(s.text)}</span>
      <span class="subtask-chip-actions">
        <button type="button" class="subtask-done-btn ${s.done ? "done" : ""}" data-sub-done="${i}" title="انجام شد">✓</button>
        <button type="button" class="subtask-remove-btn" data-sub-remove="${i}" title="حذف">✕</button>
      </span>
    </div>
  `
    )
    .join("");
}

/** افزودن زیرتسک در مودال */
export function addModalSubtask(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  modalSubtasks.push({ id: genId(), text: clean, done: false });
  renderModalSubtasks();
}

/** حذف زیرتسک */
export function deleteModalSubtask(index) {
  if (index >= 0 && index < modalSubtasks.length) {
    modalSubtasks.splice(index, 1);
    renderModalSubtasks();
  }
}

/** تغییر وضعیت انجام زیرتسک */
export function toggleModalSubtaskDone(index) {
  if (index >= 0 && index < modalSubtasks.length) {
    modalSubtasks[index].done = !modalSubtasks[index].done;
    renderModalSubtasks();
  }
}

/** دریافت زیرتسک‌های فعلی مودال */
export function getModalSubtasks() {
  return modalSubtasks.map((s) => ({ ...s }));
}

/** تنظیم شناسه‌ی تسک در حال ویرایش */
export function setEditingId(id) {
  editingId = id;
}

/** دریافت شناسه‌ی تسک در حال ویرایش */
export function getEditingId() {
  return editingId;
}
