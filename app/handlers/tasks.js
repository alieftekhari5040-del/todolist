/* ============================================================
   نئوتسک — هندلرهای تسک (Task Handlers)
   ============================================================ */

import { store, actions } from "../../store.js";
import { SELECTORS, MESSAGES } from "../../constants.js";
import { $, showToast, showToastWithAction, validateTaskForm } from "../../utils.js";
import {
  renderTaskModal,
  closeTaskModal,
  getModalSubtasks,
} from "../render/taskModal.js";

/** افزودن سریع تسک از باکس بالای لیست */
export function handleQuickAdd() {
  const input = $(SELECTORS.quickAddInput);
  if (!input) return;

  const title = input.value.trim();
  const validation = validateTaskForm(title);
  if (!validation.valid) {
    showToast(validation.message, "error");
    input.focus();
    return;
  }

  const result = actions.addTask(store.getState(), { title, priority: "medium", subtasks: [] });
  store.setState(result);
  input.value = "";
  showToast(MESSAGES.taskAdded, "success", `«${title}»`);
}

/** باز کردن مودال ویرایش تسک */
export function handleEditTask(id) {
  const task = store.getState().tasks.find((t) => t.id === id);
  if (task) renderTaskModal(task);
}

/** حذف تسک (با امکان بازگردانی) */
export function handleDeleteTask(id) {
  const state = store.getState();
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;

  if (!confirm(MESSAGES.confirmDeleteTask(task.title))) return;

  const result = actions.deleteTask(state, id);
  store.setState(result);
  showToastWithAction(MESSAGES.taskDeleted, task.title, "بازگردانی", undoDelete);
}

/** تغییر وضعیت انجام/انجام‌نشده */
export function handleToggleTask(id) {
  const state = store.getState();
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;

  const result = actions.toggleTask(state, id);
  store.setState(result);

  if (!task.completed) {
    showToast(MESSAGES.taskCompleted, "success", `«${task.title}»`);
  }
}

/** بازگردانی آخرین تسک حذف‌شده */
export function undoDelete() {
  const result = actions.undoDelete(store.getState());
  if (!result.tasks) return;
  store.setState(result);
  showToast(MESSAGES.taskRestored, "info");
}

/** ذخیره تسک از فرم مودال */
export function handleSaveTask(formData) {
  const title = formData.get("title")?.trim() || "";
  const validation = validateTaskForm(title);
  if (!validation.valid) {
    showToast(validation.message, "error");
    $(SELECTORS.taskTitle)?.focus();
    return;
  }

  const editingId = $(SELECTORS.taskId)?.value || null;
  const subtasks = getModalSubtasks();

  const taskData = {
    title,
    notes: formData.get("notes")?.trim() || "",
    priority: formData.get("priority") || "medium",
    categoryId: formData.get("categoryId") || null,
    dueDate: formData.get("dueDate") || null,
    dueTime: formData.get("dueTime") || null,
    repeat: formData.get("repeat") || "none",
    subtasks,
  };

  let result;
  if (editingId) {
    result = actions.updateTask(store.getState(), editingId, taskData);
  } else {
    result = actions.addTask(store.getState(), taskData);
  }

  store.setState(result);
  closeTaskModal();
  showToast(editingId ? MESSAGES.taskUpdated : MESSAGES.taskAdded, "success", `«${title}»`);
}
