/* ============================================================
   نئوتسک — رندر مودال عادت (Habit Modal)
   ============================================================ */

import { store } from "../../store.js";
import { WEEK_DAYS, HABIT_ICONS } from "../../constants.js";
import { $, $$ } from "../../utils.js";

/** رندر مودال عادت */
export function renderHabitModal(habit = null) {
  const modalTitle = $("#habitModalTitle");
  const habitId = $("#habitId");
  const habitTitle = $("#habitTitle");
  const habitNotes = $("#habitNotes");
  const habitIcon = $("#habitIcon");
  const habitColor = $("#habitColor");
  const habitCategory = $("#habitCategory");
  const habitTargetCount = $("#habitTargetCount");
  const habitRepeatType = $("#habitRepeatType");
  const habitRepeatDays = $("#habitRepeatDays");
  const habitReminderTime = $("#habitReminderTime");
  const habitIconPicker = $("#habitIconPicker");
  const habitColorPicker = $("#habitColorPicker");
  const weekDaysPicker = $("#weekDaysPicker");
  const habitModalSubmit = $("#habitModalSubmit");

  if (!modalTitle) return;

  // رندر آیکون‌ها
  if (habitIconPicker) {
    habitIconPicker.innerHTML = HABIT_ICONS.map(
      (icon) => `
      <button type="button" class="icon-option ${icon === (habit?.icon || "🎯") ? "active" : ""}" data-icon="${icon}" aria-label="${icon}">${icon}</button>
    `
    ).join("");
  }

  // رندر رنگ‌ها
  const colors = [
    "#a855f7",
    "#8b5cf6",
    "#ec4899",
    "#f472b6",
    "#f87171",
    "#fb923c",
    "#fbbf24",
    "#84cc16",
    "#34d399",
    "#22d3ee",
    "#06b6d4",
    "#6366f1",
  ];
  if (habitColorPicker) {
    habitColorPicker.innerHTML = colors
      .map(
        (color) => `
      <button type="button" class="color-option ${color === (habit?.color || "#a855f7") ? "active" : ""}" data-color="${color}" style="background: ${color}" aria-label="${color}"></button>
    `
      )
      .join("");
  }

  // رندر روزهای هفته
  if (weekDaysPicker) {
    weekDaysPicker.innerHTML = WEEK_DAYS.map(
      (day) => `
      <button type="button" class="week-day-btn ${habit?.repeatDays?.includes(day.value) ? "active" : ""}" data-day="${day.value}" aria-label="${day.name}">
        <span>${day.short}</span>
      </button>
    `
    ).join("");
  }

  // رندر دسته‌ها
  if (habitCategory) {
    const state = store.getState();
    habitCategory.innerHTML =
      `<option value="">بدون دسته</option>` +
      state.categories
        .map(
          (c) =>
            `<option value="${c.id}" ${c.id === habit?.categoryId ? "selected" : ""}>${c.icon} ${c.name}</option>`
        )
        .join("");
  }

  if (habit) {
    habitId.value = habit.id;
    modalTitle.textContent = "ویرایش عادت";
    habitModalSubmit.textContent = "ذخیره تغییرات";
    habitTitle.value = habit.title;
    habitNotes.value = habit.notes || "";
    habitIcon.value = habit.icon || "🎯";
    habitColor.value = habit.color || "#a855f7";
    habitCategory.value = habit.categoryId || "";
    habitTargetCount.value = habit.targetCount || 1;
    habitRepeatType.value = habit.repeatType || "custom";
    habitRepeatDays.value = JSON.stringify(habit.repeatDays || []);
    habitReminderTime.value = habit.reminderTime || "";
    updateRepeatPresets(habit.repeatType || "custom");
    updateWeekDaysVisibility(habit.repeatType || "custom");
  } else {
    habitId.value = "";
    modalTitle.textContent = "عادت جدید";
    habitModalSubmit.textContent = "ذخیره عادت";
    habitTitle.value = "";
    habitNotes.value = "";
    habitIcon.value = "🎯";
    habitColor.value = "#a855f7";
    habitCategory.value = "";
    habitTargetCount.value = 1;
    habitRepeatType.value = "daily";
    habitRepeatDays.value = JSON.stringify([0, 1, 2, 3, 4, 5, 6]);
    habitReminderTime.value = "";
    updateRepeatPresets("daily");
    updateWeekDaysVisibility("daily");
  }
}

/** به‌روزرسنی پیش‌فرض‌های تکرار */
export function updateRepeatPresets(repeatType) {
  $$(".repeat-preset-btn").forEach((btn) => {
    const isActive = btn.dataset.repeatType === repeatType;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive);
  });
}

/** به‌روزرسانی نمایش روزهای هفته */
export function updateWeekDaysVisibility(repeatType) {
  const weekDaysPicker = $("#weekDaysPicker");
  if (!weekDaysPicker) return;
  if (repeatType === "custom") {
    weekDaysPicker.style.display = "grid";
  } else {
    weekDaysPicker.style.display = "none";
  }
}

/** دریافت روزهای انتخاب شده */
export function getSelectedRepeatDays() {
  const buttons = $$(".week-day-btn.active");
  return Array.from(buttons).map((btn) => parseInt(btn.dataset.day, 10));
}

/** تبدیل فرم عادت به آبجکت */
export function habitFormToObject(formData) {
  return {
    title: formData.get("title")?.trim() || "",
    notes: formData.get("notes")?.trim() || "",
    categoryId: formData.get("categoryId") || null,
    icon: formData.get("icon") || "🎯",
    color: formData.get("color") || "#a855f7",
    repeatType: formData.get("repeatType") || "custom",
    repeatDays: JSON.parse(formData.get("repeatDays") || "[]"),
    reminderTime: formData.get("reminderTime") || null,
    targetCount: parseInt(formData.get("targetCount") || "1", 10),
  };
}
