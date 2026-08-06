/* ============================================================
   نئوتسک — Event Listeners (Task Modal)
   ============================================================ */

import { SELECTORS } from "../constants.js";
import { $ } from "../utils.js";
import { closeTaskModal } from "../render/taskModal.js";
import { handleQuickAdd, handleSaveTask } from "../handlers/tasks.js";
import { addModalSubtask, deleteModalSubtask, updateModalSubtask } from "../render/taskModal.js";

export function initTaskModalEvents() {
  const taskModal = $(SELECTORS.taskModal);
  const modalClose = $(SELECTORS.modalClose);
  const modalCancel = $(SELECTORS.modalCancel);
  const taskForm = $(SELECTORS.taskForm);
  const quickAddForm = $(SELECTORS.quickAddForm);
  const subtaskNewInput = $(SELECTORS.subtaskNewInput);
  const addSubtaskBtn = $(SELECTORS.addSubtaskBtn);

  if (quickAddForm) {
    quickAddForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuickAdd();
    });
  }

  if (modalClose) modalClose.addEventListener("click", closeTaskModal);
  if (modalCancel) modalCancel.addEventListener("click", closeTaskModal);
  if (taskModal) {
    taskModal.addEventListener("click", (e) => {
      if (e.target === taskModal) closeTaskModal();
    });
  }

  if (taskForm) {
    taskForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(taskForm);
      handleSaveTask(formData);
    });
  }

  if (addSubtaskBtn && subtaskNewInput) {
    addSubtaskBtn.addEventListener("click", () => {
      addModalSubtask(subtaskNewInput.value);
      subtaskNewInput.value = "";
    });
    subtaskNewInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addModalSubtask(subtaskNewInput.value);
        subtaskNewInput.value = "";
      }
    });
  }

  // زیرتسک‌ها در مودال (دیلیگیشن)
  const subtaskInputs = $(SELECTORS.subtaskInputs);
  if (subtaskInputs) {
    subtaskInputs.addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-del-subtask]");
      if (delBtn) deleteModalSubtask(parseInt(delBtn.dataset.delSubtask, 10));
    });
    subtaskInputs.addEventListener("input", (e) => {
      const input = e.target.closest(".subtask-input");
      if (input) updateModalSubtask(parseInt(input.dataset.subtaskIndex, 10), input.value);
    });
  }
}