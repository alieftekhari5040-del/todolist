/* ============================================================
   نئوتسک — مدیریت حالت (Store Pattern)
   ============================================================ */

"use strict";

import { DEFAULT_CATEGORIES, STORAGE_KEYS, CATEGORY_COLORS, CATEGORY_ICONS } from "./constants.js";
import { handleStorageError, createTaskObject, normalizeSubtasks, genId, createRepeatTask, isOverdue, isDueToday, todayStr, dateOnlyStr, createHabitObject, normalizeHabitRepeatDays, calculateStreak, calculateCompletionRate, isHabitDueOnDate } from "./utils.js";

/** ایجاد Store با Pattern Observer */
export function createStore(initialState = {}) {
  let state = { ...initialState };
  const listeners = new Set();

  /** اشتراک در تغییرات */
  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  /** اطلاع‌رسانی به تمام شنوندگان */
  function notify() {
    listeners.forEach((listener) => listener(state));
  }

  /** دریافت حالت فعلی */
  function getState() {
    return state;
  }

  /** به‌روزرسانی حالت (Immutable) */
  function setState(partial) {
    state = { ...state, ...partial };
    notify();
    return state;
  }

  /** به‌روزرسانی تو در تو */
  function updateState(updater) {
    state = updater(state);
    notify();
    return state;
  }

  return { getState, setState, updateState, subscribe };
}

/** حالت پیش‌فرض برنامه */
export const defaultAppState = {
  tasks: [],
  habits: [],
  categories: [...DEFAULT_CATEGORIES],
  filter: "all",
  quickFilter: "all",
  categoryFilter: null,
  searchQuery: "",
  sortBy: "created",
  focusMode: false,
  lastDeleted: null,
  navTab: "tasks", // tasks | habits
  // Habit specific state
  habitFilter: "all", // all, active, archived
  habitCategoryFilter: null,
  habitViewMode: "today", // today, week, month
  habitSortBy: "streak", // streak, rate, title, created
};

/** ایجاد Store اصلی برنامه */
export const store = createStore(defaultAppState);

/** ذخیره‌سازی در localStorage */
export function persistState(state) {
  try {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(state.tasks));
    localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(state.habits));
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(state.categories));
    localStorage.setItem(
      STORAGE_KEYS.view,
      JSON.stringify({
        filter: state.filter,
        quickFilter: state.quickFilter,
        categoryFilter: state.categoryFilter,
        sortBy: state.sortBy,
        focusMode: state.focusMode,
        navTab: state.navTab,
        habitFilter: state.habitFilter,
        habitCategoryFilter: state.habitCategoryFilter,
        habitViewMode: state.habitViewMode,
        habitSortBy: state.habitSortBy,
      })
    );
    return { success: true };
  } catch (e) {
    return { success: false, error: handleStorageError(e) };
  }
}

/** بارگذاری از localStorage */
export function loadPersistedState() {
  try {
    const tasksRaw = localStorage.getItem(STORAGE_KEYS.tasks);
    const habitsRaw = localStorage.getItem(STORAGE_KEYS.habits);
    const catsRaw = localStorage.getItem(STORAGE_KEYS.categories);
    const viewRaw = localStorage.getItem(STORAGE_KEYS.view);

    const tasks = tasksRaw ? JSON.parse(tasksRaw) : [];
    const habits = habitsRaw ? JSON.parse(habitsRaw) : [];
    const parsedCats = catsRaw ? JSON.parse(catsRaw) : [];
    const categories = parsedCats.length > 0 ? parsedCats : [...DEFAULT_CATEGORIES];
    const view = viewRaw ? JSON.parse(viewRaw) : {};

    return { tasks, habits, categories, view, error: null };
  } catch (e) {
    console.error("خطا در بارگذاری:", e);
    return { tasks: [], habits: [], categories: [...DEFAULT_CATEGORIES], view: {}, error: e };
  }
}

/** ساخت payload نسخه پشتیبان (شامل تسک، دسته و عادت) */
export function buildBackupPayload(state) {
  return {
    app: "neotask",
    version: 3,
    exportedAt: new Date().toISOString(),
    tasks: state.tasks,
    categories: state.categories,
    habits: state.habits,
  };
}

/** مرتب‌سازی تسک‌ها */
function sortTasks(tasks, sortBy) {
  const sorted = [...tasks];

  switch (sortBy) {
    case "created":
      sorted.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      break;
    case "due":
      sorted.sort((a, b) => {
        const da = a.dueDate ? dateOnlyStr(a.dueDate) : "9999-99-99";
        const db = b.dueDate ? dateOnlyStr(b.dueDate) : "9999-99-99";
        if (da !== db) return da.localeCompare(db);
        const ta = a.dueTime || "99:99";
        const tb = b.dueTime || "99:99";
        return ta.localeCompare(tb);
      });
      break;
    case "priority": {
      const order = { high: 0, medium: 1, low: 2 };
      sorted.sort((a, b) => {
        const oa = a.completed ? 3 : order[a.priority] ?? 2;
        const ob = b.completed ? 3 : order[b.priority] ?? 2;
        return oa - ob;
      });
      break;
    }
    case "title":
      sorted.sort((a, b) => a.title.localeCompare(b.title, "fa"));
      break;
  }

  return sorted;
}

/** Selectorهای مشتق شده (Derived State) */
export const selectors = {
  /** تسک‌های قابل مشاهده با اعمال تمام فیلترها */
  getVisibleTasks: (state) => {
    let tasks = [...state.tasks];

    // جستجو
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      tasks = tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.notes || "").toLowerCase().includes(q) ||
          (t.subtasks || []).some((s) => s.text.toLowerCase().includes(q))
      );
    }

    // فیلتر وضعیت
    if (state.filter === "active") tasks = tasks.filter((t) => !t.completed);
    if (state.filter === "completed") tasks = tasks.filter((t) => t.completed);

    // فیلتر سریع
    if (state.quickFilter === "today") {
      tasks = tasks.filter((t) => !t.completed && isDueToday(t));
    } else if (state.quickFilter === "upcoming") {
      tasks = tasks.filter((t) => !t.completed && t.dueDate && dateOnlyStr(t.dueDate) > todayStr());
    } else if (state.quickFilter === "overdue") {
      tasks = tasks.filter((t) => !t.completed && isOverdue(t));
    } else if (state.quickFilter === "high") {
      tasks = tasks.filter((t) => !t.completed && t.priority === "high");
    }

    // فیلتر دسته
    if (state.categoryFilter) {
      tasks = tasks.filter((t) => t.categoryId === state.categoryFilter);
    }

    // حالت فوکوس
    if (state.focusMode) {
      tasks = tasks.filter((t) => !t.completed && (t.priority === "high" || isOverdue(t) || isDueToday(t)));
    }

    // مرتب‌سازی
    tasks = sortTasks(tasks, state.sortBy);

    // تسک‌های انجام‌شده آخر
    tasks.sort((a, b) => {
      if (a.completed && !b.completed) return 1;
      if (!a.completed && b.completed) return -1;
      return 0;
    });

    return tasks;
  },

  /** آمار کلی */
  getStats: (state) => {
    const total = state.tasks.length;
    let done = 0;
    let overdue = 0;
    for (const t of state.tasks) {
      if (t.completed) done++;
      else if (isOverdue(t)) overdue++;
    }
    return {
      total,
      done,
      pending: total - done,
      overdue,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  },

  /** تعداد تسک‌ها بر اساس دسته */
  getCategoryCounts: (state) => {
    const counts = {};
    state.tasks
      .filter((t) => !t.completed)
      .forEach((t) => {
        const catId = t.categoryId || "uncategorized";
        counts[catId] = (counts[catId] || 0) + 1;
      });
    return counts;
  },

  /** تعداد برای فیلترهای سریع */
  getQuickFilterCounts: (state) => {
    const counts = { all: 0, today: 0, upcoming: 0, overdue: 0, high: 0 };
    const today = todayStr();
    for (const t of state.tasks) {
      if (t.completed) continue;
      counts.all++;
      if (isDueToday(t)) counts.today++;
      if (t.dueDate && dateOnlyStr(t.dueDate) > today) counts.upcoming++;
      if (isOverdue(t)) counts.overdue++;
      if (t.priority === "high") counts.high++;
    }
    return counts;
  },
};

/** مرتب‌سازی عادت‌ها */
function sortHabits(habits, sortBy) {
  const sorted = [...habits];
  
  switch (sortBy) {
    case "streak":
      sorted.sort((a, b) => (b.currentStreak || 0) - (a.currentStreak || 0));
      break;
    case "rate":
      sorted.sort((a, b) => calculateCompletionRate(b) - calculateCompletionRate(a));
      break;
    case "title":
      sorted.sort((a, b) => a.title.localeCompare(b.title, "fa"));
      break;
    case "created":
      sorted.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      break;
  }
  
  return sorted;
}

/** Selectorهای عادت‌ها */
export const habitSelectors = {
  /** عادت‌های قابل مشاهده */
  getVisibleHabits: (state) => {
    let habits;
    if (state.habitFilter === "archived") {
      habits = state.habits.filter(h => h.archived);
    } else {
      habits = state.habits.filter(h => !h.archived);
    }
    
    // فیلتر دسته
    if (state.habitCategoryFilter) {
      habits = habits.filter(h => h.categoryId === state.habitCategoryFilter);
    }
    
    // مرتب‌سازی
    habits = sortHabits(habits, state.habitSortBy);
    
    return habits;
  },
  
  /** عادت‌های امروز */
  getTodayHabits: (state) => {
    const today = new Date();
    return state.habits
      .filter(h => !h.archived && isHabitDueOnDate(h, today))
      .map(h => ({
        ...h,
        isCompleted: h.completions?.some(c => c.startsWith(todayStr())) || false,
        streak: calculateStreak(h),
        rate: calculateCompletionRate(h),
      }))
      .sort((a, b) => (b.currentStreak || 0) - (a.currentStreak || 0));
  },
  
  /** آمار کلی عادت‌ها */
  getHabitStats: (state) => {
    const today = new Date();
    const todayStrVal = todayStr();
    let total = 0;
    let dueToday = 0;
    let completedToday = 0;
    let streakSum = 0;
    
    for (const h of state.habits) {
      if (h.archived) continue;
      total++;
      streakSum += h.currentStreak || 0;
      if (isHabitDueOnDate(h, today)) {
        dueToday++;
        if (h.completions?.some(c => c.startsWith(todayStrVal))) completedToday++;
      }
    }
    
    return {
      total,
      dueToday,
      completedToday,
      pendingToday: dueToday - completedToday,
      avgStreak: total > 0 ? Math.round(streakSum / total) : 0,
    };
  },
};

/** Actionهای عادت‌ها */
export const habitActions = {
  /** افزودن عادت */
  addHabit: (state, habitData) => {
    const habit = createHabitObject(habitData);
    return { habits: [habit, ...state.habits] };
  },
  
  /** به‌روزرسانی عادت */
  updateHabit: (state, id, habitData) => {
    const repeatDays = normalizeHabitRepeatDays(habitData.repeatType, habitData.repeatDays);
    return {
      habits: state.habits.map(h =>
        h.id === id
          ? {
              ...h,
              title: habitData.title.trim(),
              notes: (habitData.notes || "").trim(),
              categoryId: habitData.categoryId || null,
              icon: habitData.icon || h.icon,
              color: habitData.color || h.color,
              repeatType: habitData.repeatType || h.repeatType,
              repeatDays,
              reminderTime: habitData.reminderTime || null,
              targetCount: habitData.targetCount || h.targetCount,
            }
          : h
      ),
    };
  },
  
  /** تغییر وضعیت انجام عادت برای امروز */
  toggleHabitToday: (state, id) => {
    const today = todayStr();
    const habit = state.habits.find(h => h.id === id);
    if (!habit) return {};
    
    const isCompleted = habit.completions?.some(c => c.startsWith(today)) || false;
    let newCompletions;
    
    if (isCompleted) {
      newCompletions = habit.completions.filter(c => !c.startsWith(today));
    } else {
      newCompletions = [...(habit.completions || []), new Date().toISOString()];
    }
    
    const streak = calculateStreak({ ...habit, completions: newCompletions });
    const bestStreak = Math.max(streak, habit.bestStreak || 0);
    
    return {
      habits: state.habits.map(h =>
        h.id === id
          ? { ...h, completions: newCompletions, currentStreak: streak, bestStreak }
          : h
      ),
    };
  },
  
  /** حذف عادت */
  deleteHabit: (state, id) => {
    const index = state.habits.findIndex(h => h.id === id);
    if (index === -1) return {};
    
    const newHabits = state.habits.filter(h => h.id !== id);
    return { habits: newHabits };
  },
  
  /** بایگانی/بازگردانی عادت */
  toggleArchiveHabit: (state, id) => {
    return {
      habits: state.habits.map(h =>
        h.id === id ? { ...h, archived: !h.archived } : h
      ),
    };
  },

  /** ثبت انجام عادت در یک تاریخ مشخص (تقویم هفته) */
  addCompletion: (state, id, date) => {
    const habit = state.habits.find(h => h.id === id);
    if (!habit) return {};

    // یکتا نگه داشتن رکوردها بر اساس تاریخ
    const dayKey = String(date).slice(0, 10);
    if (habit.completions?.some(c => c.slice(0, 10) === dayKey)) return {};

    const newCompletions = [...(habit.completions || []), `${dayKey}T12:00:00.000Z`];
    const streak = calculateStreak({ ...habit, completions: newCompletions });
    return {
      habits: state.habits.map(h =>
        h.id === id
          ? { ...h, completions: newCompletions, currentStreak: streak, bestStreak: Math.max(streak, h.bestStreak || 0) }
          : h
      ),
    };
  },

  /** حذف انجام عادت در یک تاریخ مشخص (تقویم هفته) */
  removeCompletion: (state, id, date) => {
    const habit = state.habits.find(h => h.id === id);
    if (!habit) return {};

    const dayKey = String(date).slice(0, 10);
    const newCompletions = (habit.completions || []).filter(c => c.slice(0, 10) !== dayKey);
    const streak = calculateStreak({ ...habit, completions: newCompletions });
    return {
      habits: state.habits.map(h =>
        h.id === id
          ? { ...h, completions: newCompletions, currentStreak: streak }
          : h
      ),
    };
  },
  
  /** تنظیم فیلترهای عادت */
  setHabitFilter: (state, habitFilter) => ({ habitFilter }),
  setHabitCategoryFilter: (state, habitCategoryFilter) => ({ habitCategoryFilter }),
  setHabitViewMode: (state, habitViewMode) => ({ habitViewMode }),
  setHabitSortBy: (state, habitSortBy) => ({ habitSortBy }),
};

/** Actionها (موتاتورهای حالت) */
export const actions = {
  /** افزودن تسک */
  addTask: (state, taskData) => {
    const task = createTaskObject(taskData);
    return { tasks: [task, ...state.tasks] };
  },

  /** به‌روزرسانی تسک */
  updateTask: (state, id, taskData) => {
    return {
      tasks: state.tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              title: taskData.title.trim(),
              notes: (taskData.notes || "").trim(),
              priority: taskData.priority || "medium",
              categoryId: taskData.categoryId || null,
              dueDate: taskData.dueDate || null,
              dueTime: taskData.dueTime || null,
              repeat: taskData.repeat || "none",
              subtasks: normalizeSubtasks(taskData.subtasks),
            }
          : t
      ),
    };
  },

  /** تغییر وضعیت انجام/انجام‌نشده */
  toggleTask: (state, id) => {
    const task = state.tasks.find((t) => t.id === id);
    if (!task) return {};

    const updated = { ...task, completed: !task.completed, completedAt: !task.completed ? Date.now() : null };
    let newTasks = state.tasks.map((t) => (t.id === id ? updated : t));

    // اگر تکرار فعال بود، تسک جدید بساز
    if (updated.completed && task.repeat && task.repeat !== "none") {
      const repeatTask = createRepeatTask(task);
      newTasks = [repeatTask, ...newTasks];
    }

    return { tasks: newTasks };
  },

  /** حذف تسک */
  deleteTask: (state, id) => {
    const index = state.tasks.findIndex((t) => t.id === id);
    if (index === -1) return {};

    const removed = state.tasks[index];
    const newTasks = state.tasks.filter((t) => t.id !== id);
    return { tasks: newTasks, lastDeleted: { task: removed, index } };
  },

  /** بازگردانی حذف */
  undoDelete: (state) => {
    if (!state.lastDeleted) return {};
    const { task, index } = state.lastDeleted;
    const newTasks = [...state.tasks];
    newTasks.splice(index, 0, task);
    return { tasks: newTasks, lastDeleted: null };
  },

  /** افزودن دسته */
  addCategory: (state, name) => {
    const color = CATEGORY_COLORS[state.categories.length % CATEGORY_COLORS.length];
    const icon = CATEGORY_ICONS[state.categories.length % CATEGORY_ICONS.length];
    const category = { id: genId(), name: name.trim(), color, icon };
    return { categories: [...state.categories, category] };
  },

  /** ویرایش دسته */
  updateCategory: (state, id, name) => {
    return {
      categories: state.categories.map((c) => (c.id === id ? { ...c, name: name.trim() } : c)),
    };
  },

  /** حذف دسته */
  deleteCategory: (state, id) => {
    const newCategories = state.categories.filter((c) => c.id !== id);
    const newTasks = state.tasks.map((t) => (t.categoryId === id ? { ...t, categoryId: null } : t));
    const newCategoryFilter = state.categoryFilter === id ? null : state.categoryFilter;
    return { categories: newCategories, tasks: newTasks, categoryFilter: newCategoryFilter };
  },

  /** تنظیم فیلترها */
  setFilter: (state, filter) => ({ filter }),
  setQuickFilter: (state, quickFilter) => ({ quickFilter }),
  setCategoryFilter: (state, categoryFilter) => ({ categoryFilter }),
  setSearchQuery: (state, searchQuery) => ({ searchQuery }),
  setSortBy: (state, sortBy) => ({ sortBy }),
  toggleFocusMode: (state) => ({ focusMode: !state.focusMode }),
  setNavTab: (state, navTab) => ({ navTab }),

  /** مرتب‌سازی مجدد تسک‌ها (Drag & Drop) — فقط تسک‌های قابل مشاهده جابه‌جا می‌شوند */
  reorderTasks: (state, visibleOrderedIds) => {
    const visibleSet = new Set(visibleOrderedIds);
    const byId = new Map(state.tasks.map((t) => [t.id, t]));
    const orderedVisible = visibleOrderedIds.map((id) => byId.get(id)).filter(Boolean);

    // جایگاه تسک‌های غیرقابل مشاهده حفظ می‌شود و تسک‌های قابل مشاهده
    // به ترتیب جدید در همان جایگاه‌های قبلی قرار می‌گیرند
    let vi = 0;
    const tasks = state.tasks.map((t) => {
      if (visibleSet.has(t.id)) return orderedVisible[vi++] ?? t;
      return t;
    });
    return { tasks };
  },

  /** بازگردانی کامل state */
  hydrate: (state, { tasks, habits, categories, view }) => ({
    tasks: tasks || state.tasks,
    habits: habits || state.habits,
    categories: categories || state.categories,
    ...view,
  }),
};

// Re-export utils needed by selectors
export { isOverdue, isDueToday, todayStr, dateOnlyStr } from "./utils.js";