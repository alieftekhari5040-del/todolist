/* ============================================================
   نئوتسک — ثابت‌ها و تنظیمات
   ============================================================ */

"use strict";

/** پیش‌فرض دسته‌بندی‌ها */
export const DEFAULT_CATEGORIES = [
  { id: "cat-work", name: "کار", color: "#8b5cf6", icon: "💼" },
  { id: "cat-personal", name: "شخصی", color: "#22d3ee", icon: "🏠" },
  { id: "cat-shopping", name: "خرید", color: "#ec4899", icon: "🛒" },
  { id: "cat-health", name: "سلامت", color: "#34d399", icon: "💪" },
];

/** متادیتای اولویت‌ها */
export const PRIORITY_META = {
  high: { label: "بالا", color: "#f87171", emoji: "🔴", order: 0 },
  medium: { label: "متوسط", color: "#fbbf24", emoji: "🟡", order: 1 },
  low: { label: "پایین", color: "#34d399", emoji: "🟢", order: 2 },
};

/** تب‌های فیلتر وضعیت */
export const FILTER_TABS = [
  { id: "all", label: "همه" },
  { id: "active", label: "در انتظار" },
  { id: "completed", label: "انجام شده" },
];

/** فیلترهای سریع */
export const QUICK_FILTERS = [
  { id: "all", label: "🗂️ همه تسک‌ها" },
  { id: "today", label: "📅 امروز" },
  { id: "upcoming", label: "🗓️ آینده" },
  { id: "overdue", label: "⚠️ عقب افتاده" },
  { id: "high", label: "🔴 اولویت بالا" },
];

/** گزینه‌های مرتب‌سازی */
export const SORT_OPTIONS = [
  { value: "created", label: "جدیدترین" },
  { value: "due", label: "نزدیک‌ترین سررسید" },
  { value: "priority", label: "اولویت" },
  { value: "title", label: "نام (الفبا)" },
];

/** گزینه‌های تکرار */
export const REPEAT_OPTIONS = [
  { value: "none", label: "ندارد" },
  { value: "daily", label: "روزانه" },
  { value: "weekly", label: "هفتگی" },
];

/** گزینه‌های تکرار عادت (شامل روزهای هفته) */
export const HABIT_REPEAT_OPTIONS = [
  { value: "daily", label: "هر روز", days: [0,1,2,3,4,5,6] },
  { value: "weekdays", label: "روزهای هفته (شنبه-چهارشنبه)", days: [0,1,2,3,4] },
  { value: "weekends", label: "پایان هفته (پنجشنبه-جمعه)", days: [5,6] },
  { value: "custom", label: "انتخاب روزها", days: [] },
];

/** روزهای هفته برای انتخاب در عادت */
export const WEEK_DAYS = [
  { value: 0, name: "شنبه", short: "ش" },
  { value: 1, name: "یکشنبه", short: "ی" },
  { value: 2, name: "دوشنبه", short: "د" },
  { value: 3, name: "سه‌شنبه", short: "س" },
  { value: 4, name: "چهارشنبه", short: "چ" },
  { value: 5, name: "پنجشنبه", short: "پ" },
  { value: 6, name: "جمعه", short: "ج" },
];

/** آیکون‌های پیش‌فرض برای عادت‌ها */
export const HABIT_ICONS = [
  "🏃", "💧", "📚", "🧘", "💊", "🥗", "🏋️", "🛌", "📝", "🎯", "💻", "🎨",
  "🚶", "🧩", "📖", "🎵", "🌱", "☕", "🕯️", "📱", "🧼", "🦷", "🩺", "💰",
];

/** رنگ‌های پیش‌فرض برای دسته‌های جدید */
export const CATEGORY_COLORS = [
  "#a855f7", "#22d3ee", "#ec4899", "#34d399",
  "#fbbf24", "#f87171", "#8b5cf6", "#f472b6",
];

/** آیکون‌های پیش‌فرض برای دسته‌های جدید */
export const CATEGORY_ICONS = [
  "📁", "⭐", "🎯", "📚", "🎨", "💻", "✈️", "🎵", "🏋️", "🍔", "🧠", "💰",
];

/** کلیدهای ذخیره‌سازی */
export const STORAGE_KEYS = {
  tasks: "neotask_tasks_v1",
  categories: "neotask_categories_v1",
  view: "neotask_view_v1",
  habits: "neotask_habits_v1",
};

/** انتخابگرهای DOM */
export const SELECTORS = {
  todayDate: "#todayDate",
  btnBackup: "#btnBackup",
  btnImport: "#btnImport",
  importFile: "#importFile",
  statTotal: "#statTotal",
  statDone: "#statDone",
  statPending: "#statPending",
  statOverdue: "#statOverdue",
  statPercent: "#statPercent",
  progressRing: "#progressRing",
  categoryList: "#categoryList",
  quickFilters: "#quickFilters",
  addCategoryBtn: "#addCategoryBtn",
  focusModeBtn: "#focusModeBtn",
  searchInput: "#searchInput",
  filterTabs: "#filterTabs",
  sortSelect: "#sortSelect",
  quickAddForm: "#quickAddForm",
  quickAddInput: "#quickAddInput",
  sectionTitle: "#sectionTitle",
  taskCountBadge: "#taskCountBadge",
  taskList: "#taskList",
  emptyState: "#emptyState",
  emptyTitle: "#emptyTitle",
  emptyDesc: "#emptyDesc",
  bottomProgressText: "#bottomProgressText",
  bottomProgressBar: "#bottomProgressBar",
  taskModal: "#taskModal",
  modalTitle: "#modalTitle",
  modalClose: "#modalClose",
  modalCancel: "#modalCancel",
  taskForm: "#taskForm",
  taskId: "#taskId",
  taskTitle: "#taskTitle",
  taskNotes: "#taskNotes",
  taskPriority: "#taskPriority",
  taskCategory: "#taskCategory",
  taskDueDate: "#taskDueDate",
  taskDueTime: "#taskDueTime",
  taskRepeat: "#taskRepeat",
  modalSubmit: "#modalSubmit",
  subtaskInputs: "#subtaskInputs",
  subtaskNewInput: "#subtaskNewInput",
  toastContainer: "#toastContainer",

  // ناوبری و ویوها
  navTabs: ".nav-tab",
  tasksContent: "#tasksContent",
  habitsContent: "#habitsContent",
  tasksBadge: "#tasksBadge",
  habitsBadge: "#habitsBadge",
  sidebarTasks: "#sidebarTasks",
  sidebarHabits: "#sidebarHabits",
  addHabitBtn: "#addHabitBtn",
  habitFilterTabs: ".habit-filter-tab",
  habitCategoryFilter: "#habitCategoryFilter",
  habitSortSelect: "#habitSortSelect",
  viewModeBtns: ".view-mode-btn",
  habitsSectionTitle: "#habitsSectionTitle",
  habitsStatsMini: "#habitsStatsMini",
  habitSearchInput: "#habitSearchInput",
  habitTotalStat: "#habitTotalStat",
  habitStreakStat: "#habitStreakStat",
  habitRateStat: "#habitRateStat",
  habitBestStreakStat: "#habitBestStreakStat",
  habitWeekCalendar: "#habitWeekCalendar",
  habitList: "#habitList",
  habitSection: "#habitSection",
  habitEmptyState: "#habitEmptyState",
  habitEmptyTitle: "#habitEmptyTitle",
  habitEmptyDesc: "#habitEmptyDesc",

  // مودال عادت
  habitModal: "#habitModal",
  habitModalTitle: "#habitModalTitle",
  habitModalClose: "#habitModalClose",
  habitModalCancel: "#habitModalCancel",
  habitForm: "#habitForm",
  habitId: "#habitId",
  habitTitle: "#habitTitle",
  habitNotes: "#habitNotes",
  habitIconPicker: "#habitIconPicker",
  habitIcon: "#habitIcon",
  habitColorPicker: "#habitColorPicker",
  habitColor: "#habitColor",
  habitCategory: "#habitCategory",
  habitTargetCount: "#habitTargetCount",
  repeatPresetBtns: ".repeat-preset-btn",
  weekDaysPicker: "#weekDaysPicker",
  habitRepeatType: "#habitRepeatType",
  habitRepeatDays: "#habitRepeatDays",
  habitReminderTime: "#habitReminderTime",
  habitModalSubmit: "#habitModalSubmit",
};

/** کلاس‌های CSS برای وضعیت تسک */
export const TASK_STATUS_CLASSES = {
  overdue: "overdue",
  dueToday: "due-today",
  completed: "completed-task",
  priority: (p) => `priority-${p || "medium"}`,
};

/** انیمیشن‌ها */
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

/** محیط دایره پیشرفت */
export const CIRCUMFERENCE = 2 * Math.PI * 52;

/** توست پیش‌فرض‌ها */
export const TOAST_DEFAULTS = {
  duration: 3500,
  undoDuration: 5000,
  icons: {
    success: "✅",
    error: "❌",
    info: "💡",
    delete: "🗑️",
  },
};

/** رسائل پیش‌فرض */
export const MESSAGES = {
  emptyTitle: "هنوز تسکی ندارید!",
  emptyDesc: "از باکس بالا اولین تسک خود را اضافه کنید 🚀",
  noResultsTitle: "نتیجه‌ای پیدا نشد!",
  noResultsDesc: (q) => `موردی برای «${q}» پیدا نکردیم.`,
  filteredEmptyTitle: "تسکی در این بخش نیست!",
  filteredEmptyDesc: "فیلتر دیگری انتخاب کنید یا تسک جدیدی بسازید.",
  taskAdded: "تسک جدید اضافه شد ✅",
  taskUpdated: "تسک ویرایش شد ✏️",
  taskCompleted: "آفرین! تسک انجام شد 🎉",
  taskDeleted: "تسک حذف شد 🗑️",
  taskRestored: "بازگردانی شد ↩️",
  categoryAdded: "دسته جدید ساخته شد 📁",
  categoryUpdated: "دسته ویرایش شد ✏️",
  categoryDeleted: "دسته حذف شد 🗑️",
  backupDownloaded: "نسخه پشتیبان دانلود شد 💾",
  backupRestored: "داده‌ها با موفقیت بازیابی شد 📥",
  storageError: "خطا در ذخیره‌سازی! حافظه مرورگر پر شده است.",
  importError: "فایل نامعتبر است! فرمت JSON صحیح را انتخاب کنید.",
  titleRequired: "عنوان تسک را وارد کنید!",
  confirmDeleteTask: (title) => `تسک «${title}» حذف شود؟`,
  confirmDeleteCategory: (name) => `دسته «${name}» حذف شود؟\nتسک‌های این دسته بدون دسته می‌شوند.`,
  confirmImport: (tasks, cats, habits) => `آیا از بازیابی مطمئن هستید؟\n${tasks} تسک، ${cats} دسته و ${habits} عادت جایگزین داده‌های فعلی می‌شوند.`,
  // عادت‌ها
  habitAdded: "عادت جدید اضافه شد 🎯",
  habitUpdated: "عادت ویرایش شد ✏️",
  habitCompleted: "آفرین! عادت انجام شد 🔥",
  habitUncompleted: "انجام عادت لغو شد ↩️",
  habitDeleted: "عادت حذف شد 🗑️",
  habitArchived: "عادت بایگانی شد 📦",
  habitRestored: "عادت از بایگانی خارج شد 📥",
  habitTitleRequired: "عنوان عادت را وارد کنید!",
  confirmDeleteHabit: (title) => `عادت «${title}» حذف شود؟`,
  // حالت فوکوس
  focusModeOn: "حالت فوکوس فعال شد 🎯",
  focusModeOff: "حالت فوکوس غیرفعال شد 🌙",
};