/* ============================================================
   نئوتسک — Event Listeners (Task List + Drag & Drop)
   ============================================================ */

import { store, actions, selectors } from "../../store.js";
import { SELECTORS } from "../../constants.js";
import { $ } from "../../utils.js";
import { handleToggleTask, handleEditTask, handleDeleteTask } from "../handlers/tasks.js";

let dragSource = null;

export function initTaskListEvents() {
  const taskList = $(SELECTORS.taskList);
  if (!taskList) return;

  // دیلیگیشن کلیک: تکمیل / ویرایش / حذف
  taskList.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-task]");
    const editBtn = e.target.closest("[data-edit-task]");
    const delBtn = e.target.closest("[data-del-task]");

    if (toggleBtn) handleToggleTask(toggleBtn.dataset.toggleTask);
    else if (editBtn) handleEditTask(editBtn.dataset.editTask);
    else if (delBtn) handleDeleteTask(delBtn.dataset.delTask);
  });

  // Drag & Drop برای مرتب‌سازی
  taskList.addEventListener("dragstart", handleDragStart);
  taskList.addEventListener("dragover", handleDragOver);
  taskList.addEventListener("dragleave", handleDragLeave);
  taskList.addEventListener("drop", handleDrop);
  taskList.addEventListener("dragend", handleDragEnd);
}

function handleDragStart(e) {
  const item = e.target.closest(".task-item");
  if (!item) return;
  dragSource = item;
  item.classList.add("dragging");
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", item.dataset.taskId);
  }
}

function handleDragOver(e) {
  e.preventDefault();
  const item = e.target.closest(".task-item");
  if (item && item !== dragSource) item.classList.add("drag-over");
}

function handleDragLeave(e) {
  const item = e.target.closest(".task-item");
  if (item) item.classList.remove("drag-over");
}

function handleDrop(e) {
  e.preventDefault();
  const target = e.target.closest(".task-item");
  if (!target || !dragSource || target === dragSource) return;

  const sourceId = dragSource.dataset.taskId;
  const targetId = target.dataset.taskId;

  const state = store.getState();
  // ترتیب فقط بین تسک‌های قابل مشاهده (هم‌خوان با فیلتر فعلی)
  const visibleIds = selectors.getVisibleTasks(state).map((t) => t.id);
  const fromIndex = visibleIds.indexOf(sourceId);
  const toIndex = visibleIds.indexOf(targetId);
  if (fromIndex === -1 || toIndex === -1) return;

  const newOrder = [...visibleIds];
  newOrder.splice(fromIndex, 1);
  newOrder.splice(toIndex, 0, sourceId);

  store.setState(actions.reorderTasks(state, newOrder));
}

function handleDragEnd() {
  document.querySelectorAll(".task-item.dragging, .task-item.drag-over").forEach((el) => {
    el.classList.remove("dragging", "drag-over");
  });
  dragSource = null;
}
