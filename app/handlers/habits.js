/* ============================================================
   نئوتسک — هندلرهای عادت (Habit Handlers)
   ============================================================ */

import { store, actions, habitActions, selectors, habitSelectors } from "../../store.js";
import { SELECTORS, MESSAGES, HABIT_REPEAT_OPTIONS } from "../../constants.js";
import { $, $$, escapeHtml, toFa, showToast, toLocalDateStr, genId } from "../../utils.js";
import { renderHabitModal, updateRepeatPresets, updateWeekDaysVisibility, getSelectedRepeatDays, habitFormToObject } from "../render/habitModal.js";
import { renderAll } from "../main.js";

/** باز کردن مودال افزودن عادت */
export function handleAddHabit() {
  renderHabitModal(null);
  $("#habitModal").classList.add("open");
  $("#habitTitle").focus();
}

/** باز کردن مودال ویرایش عادت */
export function handleEditHabit(id) {
  const state = store.getState();
  const habit = state.habits.find((h) => h.id === id);
  if (habit) {
    renderHabitModal(habit);
    $("#habitModal").classList.add("open");
    $("#habitTitle").focus();
  }
}

/** حذف عادت */
export function handleDeleteHabit(id) {
  const state = store.getState();
  const habit = state.habits.find((h) => h.id === id);
  if (!habit) return;

  if (!confirm(MESSAGES.confirmDeleteHabit(habit.title))) return;

  const result = habitActions.deleteHabit(state, id);
  store.setState(result);
  persistAndRender();
  showToast(MESSAGES.habitDeleted, "info");
}

/** بایگانی/لغو بایگانی عادت */
export function handleArchiveHabit(id) {
  const state = store.getState();
  const habit = state.habits.find((h) => h.id === id);
  if (!habit) return;

  const result = habitActions.toggleArchiveHabit(state, id);
  store.setState(result);
  persistAndRender();
  showToast(habit.archived ? MESSAGES.habitRestored : MESSAGES.habitArchived, "info");
}

/** تغییر وضعیت انجام عادت */
export function handleToggleHabit(id) {
  const state = store.getState();
  const habit = state.habits.find((h) => h.id === id);
  if (!habit) return;

  const today = toLocalDateStr(new Date());
  const isCompleted = habit.completions?.includes(today) || false;

  let result;
  if (isCompleted) {
    result = habitActions.removeCompletion(state, id, today);
  } else {
    result = habitActions.addCompletion(state, id, today);
  }

  store.setState(result);
  persistAndRender();
  showToast(isCompleted ? MESSAGES.habitUncompleted : MESSAGES.habitCompleted, "success");
}

/** ذخیره عادت از مودال */
export function handleSaveHabit(formData) {
  const title = formData.get("title")?.trim() || "";
  if (!title) {
    showToast("عنوان عادت الزامی است", "error");
    return;
  }

  const state = store.getState();
  const habitId = $("#habitId").value;
  const repeatDays = getSelectedRepeatDays();

  const habitData = habitFormToObject(formData);
  habitData.repeatDays = repeatDays;

  let result;
  if (habitId) {
    result = habitActions.updateHabit(state, habitId, habitData);
  } else {
    habitData.id = genId();
    habitData.createdAt = new Date().toISOString();
    habitData.completions = [];
    habitData.currentStreak = 0;
    habitData.longestStreak = 0;
    habitData.archived = false;
    result = habitActions.addHabit(state, habitData);
  }

  store.setState(result);
  persistAndRender();
  closeHabitModal();

  showToast(habitId ? MESSAGES.habitUpdated : MESSAGES.habitAdded, "success");
}

/** بستن مودال عادت */
export function closeHabitModal() {
  const habitModal = $("#habitModal");
  if (habitModal) {
    habitModal.classList.remove("open");
  }
}

/** تغییر پیش‌فرض تکرار */
export function handleRepeatPresetChange(repeatType) {
  const habitRepeatType = $("#habitRepeatType");
  const habitRepeatDays = $("#habitRepeatDays");

  if (habitRepeatType) habitRepeatType.value = repeatType;

  // تنظیم روزهای هفته بر اساس پیش‌فرض
  let days = [];
  switch (repeatType) {
    case "daily":
      days = [0, 1, 2, 3, 4, 5, 6];
      break;
    case "weekdays":
      days = [0, 1, 2, 3, 4];
      break;
    case "weekends":
      days = [5, 6];
      break;
    case "custom":
      // نگه داری روزهای فعلی
      try {
        days = JSON.parse(habitRepeatDays?.value || "[]");
      } catch {
        days = [];
      }
      break;
  }

  if (habitRepeatDays) habitRepeatDays.value = JSON.stringify(days);
  updateRepeatPresets(repeatType);
  updateWeekDaysVisibility(repeatType);

  // به‌روزرسانی دکمه‌های روز هفته
  $$(".week-day-btn").forEach((btn) => {
    const day = parseInt(btn.dataset.day, 10);
    btn.classList.toggle("active", days.includes(day));
  });
}

/** تغییر روز هفته */
export function handleWeekDayToggle(day) {
  const habitRepeatDays = $("#habitRepeatDays");
  try {
    let days = JSON.parse(habitRepeatDays?.value || "[]");
    if (days.includes(day)) {
      days = days.filter((d) => d !== day);
    } else {
      days.push(day);
    }
    if (habitRepeatDays) habitRepeatDays.value = JSON.stringify(days);

    // به‌روزرسانی پیش‌فرض‌ها
    const habitRepeatType = $("#habitRepeatType");
    if (habitRepeatType) {
      if (days.length === 7) habitRepeatType.value = "daily";
      else if (days.length === 5 && !days.includes(5) && !days.includes(6)) habitRepeatType.value = "weekdays";
      else if (days.length === 2 && days.includes(5) && days.includes(6)) habitRepeatType.value = "weekends";
      else habitRepeatType.value = "custom";
    }
    updateRepeatPresets(habitRepeatType?.value || "custom");
  } catch {
    // ignore
  }
}

/** ذخیره و رندر مجدد */
function persistAndRender() {
  renderAll();
}