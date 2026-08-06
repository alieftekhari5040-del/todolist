/* ============================================================
   نئوتسک — Event Listeners (Task Modal + Quick Add)
   ============================================================ */

import { SELECTORS } from "../../constants.js";
import { $ } from "../../utils.js";
import { closeTaskModal, addModalSubtask, toggleModalSubtaskDone, deleteModalSubtask } from "../render/taskModal.js";
import { handleQuickAdd, handleSaveTask } from "../handlers/tasks.js";

export function initTaskModalEvents() {
  // افزودن سریع از باکس بالای لیست
  const quickAddForm = $(SELECTORS.quickAddForm);
  if (quickAddForm) {
    quickAddForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuickAdd();
    });
  }

  // فرم مودال تسک
  const taskForm = $(SELECTORS.taskForm);
  if (taskForm) {
    taskForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSaveTask(new FormData(taskForm));
    });
  }

  // بستن مودال
  const modalClose = $(SELECTORS.modalClose);
  const modalCancel = $(SELECTORS.modalCancel);
  const taskModal = $(SELECTORS.taskModal);

  if (modalClose) modalClose.addEventListener("click", closeTaskModal);
  if (modalCancel) modalCancel.addEventListener("click", closeTaskModal);
  if (taskModal) {
    taskModal.addEventListener("click", (e) => {
      if (e.target === taskModal) closeTaskModal();
    });
  }

  // زیرتسک‌ها
  const subtaskNewInput = $(SELECTORS.subtaskNewInput);
  if (subtaskNewInput) {
    subtaskNewInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addModalSubtask(subtaskNewInput.value);
        subtaskNewInput.value = "";
      }
    });
  }

  const subtaskInputs = $(SELECTORS.subtaskInputs);
  if (subtaskInputs) {
    subtaskInputs.addEventListener("click", (e) => {
      const doneBtn = e.target.closest("[data-sub-done]");
      if (doneBtn) {
        toggleModalSubtaskDone(parseInt(doneBtn.dataset.subDone, 10));
        return;
      }
      const removeBtn = e.target.closest("[data-sub-remove]");
      if (removeBtn) deleteModalSubtask(parseInt(removeBtn.dataset.subRemove, 10));
    });
  }
}
