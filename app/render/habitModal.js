/* ============================================================
   نئوتسک — رندر مودال عادت (Habit Modal)
   ============================================================ */

import { store } from "../../store.js";
import { SELECTORS, WEEK_DAYS, HABIT_ICONS } from "../../constants.js";
import { $, $$ } from "../../utils.js";
import { renderHabitCategoryOptions } from "./sidebar.js";

/** رنگ‌های قابل انتخاب برای عادت */
const HABIT_COLORS = [
  "#a855f7", "#22d3ee", "#ec4899", "#34d399",
  "#fbbf24", "#f87171", "#8b5cf6", "#f472b6",
  "#6366f1", "#14b8a6", "#f97316", "#84cc16",
];

/** باز کردن مودال عادت (جدید یا ویرایش) */
export function renderHabitModal(habit = null) {
  const state = store.getState();
  const habitForm = $(SELECTORS.habitForm);
  if (habitForm) habitForm.reset();

  const modalTitle = $(SELECTORS.habitModalTitle);
  const modalSubmit = $(SELECTORS.habitModalSubmit);
  const habitId = $(SELECTORS.habitId);
  const habitTitle = $(SELECTORS.habitTitle);
  const habitNotes = $(SELECTORS.habitNotes);
  const habitIcon = $(SELECTORS.habitIcon);
  const habitColor = $(SELECTORS.habitColor);
  const habitCategory = $(SELECTORS.habitCategory);
  const habitTargetCount = $(SELECTORS.habitTargetCount);
  const habitRepeatType = $(SELECTORS.habitRepeatType);
  const habitRepeatDays = $(SELECTORS.habitRepeatDays);
  const habitReminderTime = $(SELECTORS.habitReminderTime);

  // گزینه‌های دسته
  renderHabitCategoryOptions(habitCategory);

  if (habit) {
    if (modalTitle) modalTitle.textContent = "ویرایش عادت";
    if (modalSubmit) modalSubmit.textContent = "ذخیره تغییرات";
    if (habitId) habitId.value = habit.id;
    if (habitTitle) habitTitle.value = habit.title;
    if (habitNotes) habitNotes.value = habit.notes || "";
    if (habitIcon) habitIcon.value = habit.icon || "🎯";
    if (habitColor) habitColor.value = habit.color || "#a855f7";
    if (habitCategory) habitCategory.value = habit.categoryId || "";
    if (habitTargetCount) habitTargetCount.value = habit.targetCount || 1;
    if (habitRepeatType) habitRepeatType.value = habit.repeatType || "custom";
    if (habitRepeatDays) habitRepeatDays.value = JSON.stringify(habit.repeatDays || []);
    if (habitReminderTime) habitReminderTime.value = habit.reminderTime || "";
  } else {
    if (modalTitle) modalTitle.textContent = "عادت جدید";
    if (modalSubmit) modalSubmit.textContent = "افزودن عادت";
    if (habitId) habitId.value = "";
    if (habitTitle) habitTitle.value = "";
    if (habitNotes) habitNotes.value = "";
    if (habitIcon) habitIcon.value = "🎯";
    if (habitColor) habitColor.value = "#a855f7";
    if (habitCategory) habitCategory.value = "";
    if (habitTargetCount) habitTargetCount.value = 1;
    if (habitRepeatType) habitRepeatType.value = "daily";
    if (habitRepeatDays) habitRepeatDays.value = JSON.stringify([0, 1, 2, 3, 4, 5, 6]);
    if (habitReminderTime) habitReminderTime.value = "";
  }

  renderHabitIconPicker(habit?.icon || "🎯");
  renderHabitColorPicker(habit?.color || "#a855f7");
  renderWeekDaysPicker(habit?.repeatDays || [0, 1, 2, 3, 4, 5, 6]);
  updateRepeatPresets(habit?.repeatType || "daily");
  updateWeekDaysVisibility(habit?.repeatType || "daily");

  openHabitModal();
  setTimeout(() => habitTitle?.focus(), 100);
}

/** باز کردن پوشش مودال عادت */
export function openHabitModal() {
  const habitModal = $(SELECTORS.habitModal);
  if (!habitModal) return;
  habitModal.classList.add("open");
  habitModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

/** بستن مودال عادت */
export function closeHabitModal() {
  const habitModal = $(SELECTORS.habitModal);
  if (habitModal) {
    habitModal.classList.remove("open");
    habitModal.setAttribute("aria-hidden", "true");
  }
  document.body.style.overflow = "";
}

/** رندر پیکر آیکون */
export function renderHabitIconPicker(selectedIcon = "🎯") {
  const container = $(SELECTORS.habitIconPicker);
  if (!container) return;
  container.innerHTML = HABIT_ICONS.map(
    (icon) => `
    <button type="button" class="icon-option ${icon === selectedIcon ? "active" : ""}" data-icon="${icon}" aria-label="${icon}">
      ${icon}
    </button>
  `
  ).join("");
}

/** رندر پیکر رنگ */
export function renderHabitColorPicker(selectedColor = "#a855f7") {
  const container = $(SELECTORS.habitColorPicker);
  if (!container) return;
  container.innerHTML = HABIT_COLORS.map(
    (color) => `
    <button type="button" class="color-option ${color === selectedColor ? "active" : ""}" data-color="${color}" style="background: ${color}" aria-label="${color}"></button>
  `
  ).join("");
}

/** رندر دکمه‌های روزهای هفته */
export function renderWeekDaysPicker(selectedDays = [0, 1, 2, 3, 4, 5, 6]) {
  const container = $(SELECTORS.weekDaysPicker);
  if (!container) return;
  container.innerHTML = WEEK_DAYS.map(
    (day) => `
    <button type="button" class="week-day-btn ${selectedDays.includes(day.value) ? "active" : ""}" data-day="${day.value}" aria-pressed="${selectedDays.includes(day.value)}">
      <span class="week-day-short">${day.short}</span>
      <span class="week-day-name">${day.name}</span>
    </button>
  `
  ).join("");
}

/** آپدیت دکمه‌های پیش‌فرض تکرار */
export function updateRepeatPresets(activeType) {
  $$(SELECTORS.repeatPresetBtns).forEach((btn) => {
    const isActive = btn.dataset.repeatType === activeType;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive);
  });
}

/** نمایش/مخفی‌کردن پیکر روزهای هفته بر اساس نوع تکرار */
export function updateWeekDaysVisibility(repeatType) {
  const weekDaysPicker = $(SELECTORS.weekDaysPicker);
  if (!weekDaysPicker) return;
  weekDaysPicker.style.display = repeatType === "custom" ? "grid" : "none";
}

/** دریافت روزهای انتخاب‌شده از پیکر */
export function getSelectedWeekDays() {
  return Array.from($$(SELECTORS.weekDaysPicker + " .week-day-btn.active")).map((btn) =>
    parseInt(btn.dataset.day, 10)
  );
}

/** تبدیل داده‌های فرم عادت به آبجکت */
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
