/* ============================================================
   نئوتسک — Event Listeners (Habit Modal)
   ============================================================ */

import { $, $$ } from "../utils.js";
import { closeHabitModal } from "../render/habitModal.js";
import { handleSaveHabit, handleRepeatPresetChange, handleWeekDayToggle } from "../handlers/habits.js";

export function initHabitModalEvents() {
  const habitModal = $("#habitModal");
  const habitModalClose = $("#habitModalClose");
  const habitModalCancel = $("#habitModalCancel");
  const habitForm = $("#habitForm");
  const habitRepeatPresetBtns = $$(".repeat-preset-btn");
  const weekDaysPicker = $("#weekDaysPicker");
  const habitIconPicker = $("#habitIconPicker");
  const habitColorPicker = $("#habitColorPicker");

  if (habitModalClose) habitModalClose.addEventListener("click", closeHabitModal);
  if (habitModalCancel) habitModalCancel.addEventListener("click", closeHabitModal);
  if (habitModal) {
    habitModal.addEventListener("click", (e) => {
      if (e.target === habitModal) closeHabitModal();
    });
  }

  if (habitForm) {
    habitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(habitForm);
      handleSaveHabit(formData);
    });
  }

  habitRepeatPresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => handleRepeatPresetChange(btn.dataset.repeatType));
  });

  const habitRepeatType = $("#habitRepeatType");
  if (habitRepeatType) {
    habitRepeatType.addEventListener("change", () => {
      handleRepeatPresetChange(habitRepeatType.value);
    });
  }

  if (weekDaysPicker) {
    weekDaysPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".week-day-btn");
      if (btn) handleWeekDayToggle(parseInt(btn.dataset.day, 10));
    });
  }

  if (habitIconPicker) {
    habitIconPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".icon-option");
      if (btn) {
        $$(".icon-option").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        $("#habitIcon").value = btn.dataset.icon;
      }
    });
  }

  if (habitColorPicker) {
    habitColorPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".color-option");
      if (btn) {
        $$(".color-option").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        $("#habitColor").value = btn.dataset.color;
      }
    });
  }
}