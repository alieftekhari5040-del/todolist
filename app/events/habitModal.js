/* ============================================================
   نئوتسک — Event Listeners (Habit Modal)
   ============================================================ */

import { $, $$ } from "../../utils.js";
import { SELECTORS } from "../../constants.js";
import { closeHabitModal } from "../render/habitModal.js";
import { handleSaveHabit, handleRepeatPresetChange, handleWeekDayToggle } from "../handlers/habits.js";

export function initHabitModalEvents() {
  // فرم مودال عادت
  const habitForm = $(SELECTORS.habitForm);
  if (habitForm) {
    habitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSaveHabit(new FormData(habitForm));
    });
  }

  // بستن مودال
  const habitModalClose = $(SELECTORS.habitModalClose);
  const habitModalCancel = $(SELECTORS.habitModalCancel);
  const habitModal = $(SELECTORS.habitModal);

  if (habitModalClose) habitModalClose.addEventListener("click", closeHabitModal);
  if (habitModalCancel) habitModalCancel.addEventListener("click", closeHabitModal);
  if (habitModal) {
    habitModal.addEventListener("click", (e) => {
      if (e.target === habitModal) closeHabitModal();
    });
  }

  // پیش‌فرض‌های تکرار
  $$(SELECTORS.repeatPresetBtns).forEach((btn) => {
    btn.addEventListener("click", () => handleRepeatPresetChange(btn.dataset.repeatType));
  });

  // روزهای هفته (حالت سفارشی)
  const weekDaysPicker = $(SELECTORS.weekDaysPicker);
  if (weekDaysPicker) {
    weekDaysPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".week-day-btn");
      if (btn) handleWeekDayToggle(parseInt(btn.dataset.day, 10));
    });
  }

  // پیکر آیکون
  const habitIconPicker = $(SELECTORS.habitIconPicker);
  if (habitIconPicker) {
    habitIconPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".icon-option");
      if (!btn) return;
      $$(".icon-option").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const habitIcon = $(SELECTORS.habitIcon);
      if (habitIcon) habitIcon.value = btn.dataset.icon;
    });
  }

  // پیکر رنگ
  const habitColorPicker = $(SELECTORS.habitColorPicker);
  if (habitColorPicker) {
    habitColorPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".color-option");
      if (!btn) return;
      $$(".color-option").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const habitColor = $(SELECTORS.habitColor);
      if (habitColor) habitColor.value = btn.dataset.color;
    });
  }
}
