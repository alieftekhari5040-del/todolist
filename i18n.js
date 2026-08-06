/* ============================================================
   Neotask v3.1.0 — i18n (Bilingual: Persian + English)
   Simple, lightweight, no external deps
   ============================================================ */

export const SUPPORTED_LANGS = ["fa", "en"];

export const LANG_LABELS = {
  fa: { flag: "🇮🇷", name: "فارسی", dir: "rtl", htmlLang: "fa" },
  en: { flag: "🇬🇧", name: "English", dir: "ltr", htmlLang: "en" },
};

export const TRANSLATIONS = {
  fa: {
    // Header
    appName: "نئوتسک",
    appTagline: "مدیریت هوشمند کارها",
    today: "امروز",
    backup: "دانلود نسخه پشتیبان (JSON)",
    restore: "بازیابی از فایل JSON",

    // Navigation
    tasks: "تسک‌ها",
    habits: "عادت‌ها",

    // Sidebar Tasks
    categories: "دسته‌بندی‌ها",
    quickFilters: "فیلتر سریع",
    focusMode: "حالت فوکوس",
    focusHint: "فقط تسک‌های مهم و فوری را نشان بده",

    // Sidebar Habits
    habitFilters: "فیلترهای عادت",
    all: "همه",
    active: "فعال",
    archived: "بایگانی",
    habitCategory: "دسته",
    sortBy: "مرتب‌سازی",
    sortStreak: "بیشترین استریک",
    sortRate: "نرخ انجام",
    sortTitle: "نام (الفبا)",
    sortCreated: "جدیدترین",
    view: "نمایش:",
    viewToday: "امروز",
    viewWeek: "هفته",
    viewMonth: "ماه",

    // Toolbar
    searchPlaceholder: "جستجوی تسک‌ها... ( / )",
    sortNewest: "جدیدترین",
    sortDue: "نزدیک‌ترین سررسید",
    sortPriority: "اولویت",
    sortAlpha: "نام (الفبا)",

    // Quick add
    quickAddPlaceholder: "یک تسک جدید اضافه کنید... ( N )",

    // Sections
    allTasks: "همه تسک‌ها",
    habitsToday: "عادت‌های امروز",

    // Empty states
    emptyTasksTitle: "هنوز تسکی ندارید!",
    emptyTasksDesc: "از باکس بالا اولین تسک خود را اضافه کنید 🚀",
    noResultsTitle: "نتیجه‌ای پیدا نشد!",
    noResultsDesc: (q) => `موردی برای «${q}» پیدا نکردیم.`,
    filteredEmptyTitle: "تسکی در این بخش نیست!",
    filteredEmptyDesc: "فیلتر دیگری انتخاب کنید یا تسک جدیدی بسازید.",
    emptyHabitsTitle: "هنوز عادتی ندارید!",
    emptyHabitsDesc: "اولین عادت خود را اضافه کنید تا روزانه پیشرفت کنید 🌱",

    // Stats
    totalHabits: "کل عادت‌ها",
    currentStreak: "استریک فعلی",
    completionRate: "نرخ انجام",
    bestStreak: "بهترین استریک",

    // Buttons & labels
    addCategory: "ایجاد دسته جدید",
    addHabit: "افزودن عادت جدید",
    addTask: "افزودن تسک",

    // Modals
    newTask: "تسک جدید",
    editTask: "ویرایش تسک",
    saveTask: "ذخیره تسک",
    newHabit: "عادت جدید",
    editHabit: "ویرایش عادت",
    saveHabit: "ذخیره عادت",

    // Form labels
    title: "عنوان *",
    notes: "توضیحات",
    priority: "اولویت",
    category: "دسته‌بندی",
    dueDate: "تاریخ سررسید",
    dueTime: "ساعت",
    repeat: "تکرار",
    repeatNone: "ندارد",
    repeatDaily: "روزانه",
    repeatWeekly: "هفتگی",
    subtasks: "زیرتسک‌ها (Enter بزنید)",
    icon: "آیکون",
    color: "رنگ",
    targetDaily: "تکرار روزانه",
    repeatDays: "روزهای تکرار",
    reminder: "یادآوری",

    // Habit repeat presets
    repeatEveryDay: "هر روز",
    repeatWeekdays: "روزهای هفته (شنبه-چهارشنبه)",
    repeatWeekends: "پایان هفته (پنجشنبه-جمره)",
    repeatCustom: "سفارشی",

    // Footer
    footerMade: "ساخته شده با 💜 — نئوتسک",
    footerShortcuts: "N تسک جدید  / جستجو  Esc بستن",

    // Toast messages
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
    importError: "فایل نامعتبر است! فرمت JSON صحیح را انتخاب کنید.",
    titleRequired: "عنوان تسک را وارد کنید!",

    // Misc
    cancel: "انصراف",
    confirmDeleteCategory: (name) => `دسته «${name}» حذف شود؟\nتسک‌های این دسته بدون دسته می‌شوند.`,
    confirmImport: (tasks, cats, habits) =>
      `آیا از بازیابی مطمئن هستید؟\n${tasks} تسک، ${cats} دسته و ${habits} عادت جایگزین داده‌های فعلی می‌شوند.`,
  },

  en: {
    // Header
    appName: "Neotask",
    appTagline: "Smart Task & Habit Manager",
    today: "Today",
    backup: "Download Backup (JSON)",
    restore: "Restore from JSON",

    // Navigation
    tasks: "Tasks",
    habits: "Habits",

    // Sidebar Tasks
    categories: "Categories",
    quickFilters: "Quick Filters",
    focusMode: "Focus Mode",
    focusHint: "Show only important & urgent tasks",

    // Sidebar Habits
    habitFilters: "Habit Filters",
    all: "All",
    active: "Active",
    archived: "Archived",
    habitCategory: "Category",
    sortBy: "Sort by",
    sortStreak: "Highest Streak",
    sortRate: "Completion Rate",
    sortTitle: "Name (A-Z)",
    sortCreated: "Newest",
    view: "View:",
    viewToday: "Today",
    viewWeek: "Week",
    viewMonth: "Month",

    // Toolbar
    searchPlaceholder: "Search tasks... ( / )",
    sortNewest: "Newest",
    sortDue: "Nearest Due",
    sortPriority: "Priority",
    sortAlpha: "Name (A-Z)",

    // Quick add
    quickAddPlaceholder: "Add a new task... ( N )",

    // Sections
    allTasks: "All Tasks",
    habitsToday: "Today’s Habits",

    // Empty states
    emptyTasksTitle: "No tasks yet!",
    emptyTasksDesc: "Add your first task from the box above 🚀",
    noResultsTitle: "No results found!",
    noResultsDesc: (q) => `Nothing found for “${q}”.`,
    filteredEmptyTitle: "No tasks in this filter!",
    filteredEmptyDesc: "Choose a different filter or create a new task.",
    emptyHabitsTitle: "No habits yet!",
    emptyHabitsDesc: "Add your first habit to start building streaks 🌱",

    // Stats
    totalHabits: "Total Habits",
    currentStreak: "Current Streak",
    completionRate: "Completion Rate",
    bestStreak: "Best Streak",

    // Buttons & labels
    addCategory: "Add new category",
    addHabit: "Add new habit",
    addTask: "Add Task",

    // Modals
    newTask: "New Task",
    editTask: "Edit Task",
    saveTask: "Save Task",
    newHabit: "New Habit",
    editHabit: "Edit Habit",
    saveHabit: "Save Habit",

    // Form labels
    title: "Title *",
    notes: "Notes",
    priority: "Priority",
    category: "Category",
    dueDate: "Due Date",
    dueTime: "Time",
    repeat: "Repeat",
    repeatNone: "None",
    repeatDaily: "Daily",
    repeatWeekly: "Weekly",
    subtasks: "Subtasks (press Enter)",
    icon: "Icon",
    color: "Color",
    targetDaily: "Daily Target",
    repeatDays: "Repeat Days",
    reminder: "Reminder",

    // Habit repeat presets
    repeatEveryDay: "Every day",
    repeatWeekdays: "Weekdays (Sat–Wed)",
    repeatWeekends: "Weekends (Thu–Fri)",
    repeatCustom: "Custom",

    // Footer
    footerMade: "Built with 💜 — Neotask",
    footerShortcuts: "N New task  / Search  Esc Close",

    // Toast messages
    taskAdded: "Task added ✅",
    taskUpdated: "Task updated ✏️",
    taskCompleted: "Great job! Task completed 🎉",
    taskDeleted: "Task deleted 🗑️",
    taskRestored: "Restored ↩️",
    categoryAdded: "Category created 📁",
    categoryUpdated: "Category updated ✏️",
    categoryDeleted: "Category deleted 🗑️",
    backupDownloaded: "Backup downloaded 💾",
    backupRestored: "Data restored successfully 📥",
    importError: "Invalid file! Please select a valid JSON file.",
    titleRequired: "Task title is required!",

    // Misc
    cancel: "Cancel",
    confirmDeleteCategory: (name) =>
      `Delete category “${name}”?\nTasks in this category will become uncategorized.`,
    confirmImport: (tasks, cats, habits) =>
      `Restore backup?\n${tasks} tasks, ${cats} categories and ${habits} habits will replace current data.`,
  },
};

export function getCurrentLang() {
  return localStorage.getItem("neotask_lang") || "fa";
}

export function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = "fa";
  localStorage.setItem("neotask_lang", lang);
  return lang;
}

export function t(key, ...args) {
  const lang = getCurrentLang();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fa;
  const value = dict[key];

  if (typeof value === "function") {
    return value(...args);
  }
  return value ?? key;
}

export function applyLanguage(lang = null) {
  const currentLang = lang || getCurrentLang();
  const labels = LANG_LABELS[currentLang];

  // Update HTML attributes
  document.documentElement.lang = labels.htmlLang;
  document.documentElement.dir = labels.dir;

  // Update all elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const translation = t(key);
    if (translation) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        if (el.hasAttribute("placeholder")) el.placeholder = translation;
      } else {
        el.textContent = translation;
      }
    }
  });

  // Update placeholders explicitly
  const placeholders = {
    searchInput: "searchPlaceholder",
    quickAddInput: "quickAddPlaceholder",
    taskTitle: "title",
    habitTitle: "title",
  };

  Object.entries(placeholders).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = t(key);
  });

  // Update titles
  const titles = {
    btnBackup: "backup",
    btnImport: "restore",
    addCategoryBtn: "addCategory",
    addHabitBtn: "addHabit",
  };

  Object.entries(titles).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.title = t(key);
  });

  // Update dynamic section titles if needed
  const sectionTitle = document.getElementById("sectionTitle");
  if (
    (sectionTitle && sectionTitle.textContent.includes("تسک")) ||
    sectionTitle.textContent.includes("Tasks")
  ) {
    sectionTitle.textContent = t("allTasks");
  }

  const habitsTitle = document.getElementById("habitsSectionTitle");
  if (habitsTitle) {
    habitsTitle.textContent = t("habitsToday");
  }

  // Dispatch event for other parts of the app
  document.dispatchEvent(
    new CustomEvent("neotask:language-changed", {
      detail: { lang: currentLang },
    })
  );
}
