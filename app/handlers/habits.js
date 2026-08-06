/* ============================================================
   نئوتسک — هندلرهای عادت (Habit Handlers)
   ============================================================ */

import { store, habitActions } from "../../store.js";
import { SELECTORS, MESSAGES, HABIT_REPEAT_OPTIONS } from "../../constants.js";
import { $, $$, showToast, toLocalDateStr } from "../../utils.js";
import { renderHabitModal, closeHabitModal, updateRepeatPresets, updateWeekDaysVisibility } from "../render/habitModal.js";

/** باز کردن مودال افزودن عادت */
export function handleAddHabit() {
  renderHabitModal(null);
}

/** باز کردن مودال ویرایش عادت */
export function handleEditHabit(id) {
  const habit = store.getState().habits.find((h) => h.id === id);
  if (habit) renderHabitModal(habit);
}

/** حذف عادت */
export function handleDeleteHabit(id) {
  const habit = store.getState().habits.find((h) => h.id === id);
  if (!habit) return;

  if (!confirm(MESSAGES.confirmDeleteHabit(habit.title))) return;

  const result = habitActions.deleteHabit(store.getState(), id);
  store.setState(result);
  showToast(MESSAGES.habitDeleted, "info", `«${habit.title}»`);
}

/** بایگانی / بازگردانی عادت */
export function handleArchiveHabit(id) {
  const habit = store.getState().habits.find((h) => h.id === id);
  if (!habit) return;

  const result = habitActions.toggleArchiveHabit(store.getState(), id);
  store.setState(result);
  showToast(habit.archived ? MESSAGES.habitRestored : MESSAGES.habitArchived, "info", `«${habit.title}»`);
}

/** تغییر وضعیت انجام عادت برای امروز */
export function handleToggleHabit(id) {
  const habit = store.getState().habits.find((h) => h.id === id);
  if (!habit) return;

  const today = toLocalDateStr(new Date());
  const wasCompleted = habit.completions?.some((c) => c.startsWith(today)) || false;

  const result = habitActions.toggleHabitToday(store.getState(), id);
  store.setState(result);

  showToast(
    wasCompleted ? MESSAGES.habitUncompleted : MESSAGES.habitCompleted,
    "success",
    wasCompleted ? undefined : `«${habit.title}» — استریک: ${(result.habits?.find((h) => h.id === id))?.currentStreak ?? 0}`
  );
}

/** ذخیره عادت از فرم مودال */
export function handleSaveHabit(formData) {
  const title = formData.get("title")?.trim() || "";
  if (!title) {
    showToast(MESSAGES.habitTitleRequired, "error");
    $(SELECTORS.habitTitle)?.focus();
    return;
  }

  const habitId = $(SELECTORS.habitId)?.value || null;

  // منبع حقیقت روزهای تکرار، اینپوت مخفی است (پیش‌فرض‌ها و روزهای سفارشی هر دو آن را به‌روز می‌کنند)
  let repeatDays = [];
  try {
    repeatDays = JSON.parse($(SELECTORS.habitRepeatDays)?.value || "[]");
  } catch {
    repeatDays = [];
  }

  const habitData = {
    title,
    notes: formData.get("notes")?.trim() || "",
    categoryId: formData.get("categoryId") || null,
    icon: formData.get("icon") || "🎯",
    color: formData.get("color") || "#a855f7",
    repeatType: formData.get("repeatType") || "custom",
    repeatDays,
    reminderTime: formData.get("reminderTime") || null,
    targetCount: parseInt(formData.get("targetCount") || "1", 10) || 1,
  };

  let result;
  if (habitId) {
    result = habitActions.updateHabit(store.getState(), habitId, habitData);
  } else {
    result = habitActions.addHabit(store.getState(), habitData);
  }

  store.setState(result);
  closeHabitModal();
  showToast(habitId ? MESSAGES.habitUpdated : MESSAGES.habitAdded, "success", `«${title}»`);
}

/** تغییر پیش‌فرض تکرار (هر روز / روزهای هفته / آخر هفته / سفارشی) */
export function handleRepeatPresetChange(repeatType) {
  const option = HABIT_REPEAT_OPTIONS.find((o) => o.value === repeatType);
  if (!option) return;

  const habitRepeatType = $(SELECTORS.habitRepeatType);
  const habitRepeatDays = $(SELECTORS.habitRepeatDays);

  if (habitRepeatType) habitRepeatType.value = repeatType;

  // در حالت سفارشی، روزهای انتخاب‌شده‌ی فعلی حفظ می‌شوند
  let days = option.days;
  if (repeatType === "custom" && habitRepeatDays) {
    try {
      days = JSON.parse(habitRepeatDays.value || "[]");
    } catch {
      days = [];
    }
  }
  if (habitRepeatDays) habitRepeatDays.value = JSON.stringify(days);

  // همگام‌سازی دکمه‌های روز هفته
  $$(SELECTORS.weekDaysPicker + " .week-day-btn").forEach((btn) => {
    const day = parseInt(btn.dataset.day, 10);
    const active = days.includes(day);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active);
  });

  updateRepeatPresets(repeatType);
  updateWeekDaysVisibility(repeatType);
}

/** تغییر روز هفته در حالت سفارشی */
export function handleWeekDayToggle(day) {
  const habitRepeatDays = $(SELECTORS.habitRepeatDays);
  if (!habitRepeatDays) return;

  let days = [];
  try {
    days = JSON.parse(habitRepeatDays.value || "[]");
  } catch {
    days = [];
  }

  if (days.includes(day)) {
    days = days.filter((d) => d !== day);
  } else {
    days.push(day);
  }
  habitRepeatDays.value = JSON.stringify(days);

  const btn = $(`${SELECTORS.weekDaysPicker} .week-day-btn[data-day="${day}"]`);
  if (btn) {
    btn.classList.toggle("active", days.includes(day));
    btn.setAttribute("aria-pressed", days.includes(day));
  }

  // تشخیص خودکار نوع تکرار بر اساس روزهای انتخاب‌شده
  const habitRepeatType = $(SELECTORS.habitRepeatType);
  if (habitRepeatType) {
    let type = "custom";
    if (days.length === 7) type = "daily";
    else if (days.length === 5 && !days.includes(5) && !days.includes(6)) type = "weekdays";
    else if (days.length === 2 && days.includes(5) && days.includes(6)) type = "weekends";
    habitRepeatType.value = type;
  }
  updateRepeatPresets(habitRepeatType?.value || "custom");
}

/** جستجوی عادت‌ها (فیلتر سمت کلاینت روی آیتم‌های رندر شده) */
export function handleHabitSearch(query) {
  const q = String(query || "").trim().toLowerCase();
  const items = $$(SELECTORS.habitList + " .habit-item");
  items.forEach((item) => {
    const title = item.querySelector(".habit-title")?.textContent.toLowerCase() || "";
    item.style.display = !q || title.includes(q) ? "" : "none";
  });
}
