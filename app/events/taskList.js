/* ============================================================
   نئوتسک — Event Listeners (Task List)
   ============================================================ */

import { store, actions } from "../store.js";
import { SELECTORS } from "../constants.js";
import { $ } from "../utils.js";
import { handleToggleTask, handleEditTask, handleDeleteTask } from "../handlers/tasks.js";

let dragSource = null;

export function initTaskListEvents() {
  const taskList = $(SELECTORS.taskList);
  if (!taskList) return;

  taskList.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-task]");
    const editBtn = e.target.closest("[data-edit-task]");
    const delBtn = e.target.closest("[data-del-task]");

    if (toggleBtn) handleToggleTask(toggleBtn.dataset.toggleTask);
    else if (editBtn) handleEditTask(editBtn.dataset.editTask);
    else if (delBtn) handleDeleteTask(delBtn.dataset.delTask);
  });

  // Drag & Drop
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
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", item.dataset.taskId);
}

function handleDragOver(e) {
  e.preventDefault();
  const item = e.target.closest(".task-item");
  if (item && item !== dragSource) {
    item.classList.add("drag-over");
  }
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
  const tasks = [...state.tasks];
  const sourceIndex = tasks.findIndex((t) => t.id === sourceId);
  const targetIndex = tasks.findIndex((t) => t.id === targetId);

  if (sourceIndex !== -1 && targetIndex !== -1) {
    const [removed] = tasks.splice(sourceIndex, 1);
    tasks.splice(targetIndex, 0, removed);

    const result = actions.reorderTasks(state, tasks);
    store.setState(result);
    import("./main.js").then(({ persistAndRender }) => persistAndRender());
  }
}

function handleDragEnd(e) {
  const item = e.target.closest(".task-item");
  if (item) {
    item.classList.remove("dragging");
    item.classList.remove("drag-over");
  }
  dragSource = null;
}