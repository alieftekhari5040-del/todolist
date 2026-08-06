/* ============================================================
   نئوتسک — هندلرهای تسک (Task Handlers)
   ============================================================ */

import { store, actions, selectors } from "../../store.js";
import { SELECTORS, MESSAGES, PRIORITY_META } from "../../constants.js";
import { $, $$, escapeHtml, toFa, validateTaskForm, showToast, genId, todayStr } from "../../utils.js";
import { renderTaskModal, getModalSubtasks, getEditingId, setEditingId } from "../render/taskModal.js";
import { renderAll } from "../main.js";

/** باز کردن مودال افزودن تسک */
export function handleQuickAdd() {
  renderTaskModal(null);
  $(SELECTORS.taskModal).classList.add("open");
  $(SELECTORS.taskTitle).focus();
}

/** باز کردن مودال ویرایش تسک */
export function handleEditTask(id) {
  const state = store.getState();
  const task = state.tasks.find((t) => t.id === id);
  if (task) {
    renderTaskModal(task);
    $(SELECTORS.taskModal).classList.add("open");
    $(SELECTORS.taskTitle).focus();
  }
}

/** حذف تسک */
export function handleDeleteTask(id) {
  const state = store.getState();
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;

  if (!confirm(MESSAGES.confirmDeleteTask(task.title))) return;

  const result = actions.deleteTask(state, id);
  store.setState(result);
  persistAndRender();
  showToast(MESSAGES.taskDeleted, "info");
}

/** تغییر وضعیت تسک */
export function handleToggleTask(id) {
  const state = store.getState();
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;

  const result = actions.toggleTask(state, id);
  store.setState(result);
  persistAndRender();

  const newTask = result.tasks.find((t) => t.id === id);
  if (newTask?.completed) {
    showToast(MESSAGES.taskCompleted, "success");
  }
}

/** ذخیره تسک از مودال */
export async function handleSaveTask(formData) {
  const validation = validateTaskForm(formData);
  if (!validation.valid) {
    showToast(validation.error, "error");
    return;
  }

  const state = store.getState();
  const editingId = getEditingId();
  const subtasks = getModalSubtasks();

  const taskData = {
    title: formData.get("title")?.trim() || "",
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
    result = actions.updateTask(state, editingId, taskData);
  } else {
    taskData.id = genId();
    taskData.createdAt = new Date().toISOString();
    taskData.completed = false;
    result = actions.addTask(state, taskData);
  }

  store.setState(result);
  persistAndRender();
  closeTaskModal();

  showToast(editingId ? MESSAGES.taskUpdated : MESSAGES.taskAdded, "success");
}

/** بستن مودال تسک */
export function closeTaskModal() {
  const taskModal = $(SELECTORS.taskModal);
  if (taskModal) {
    taskModal.classList.remove("open");
  }
  setEditingId(null);
}

/** ذخیره و رندر مجدد */
function persistAndRender() {
  // persistState در main.js صدا زده می‌شود
  renderAll();
}