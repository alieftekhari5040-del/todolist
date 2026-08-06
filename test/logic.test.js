/* ============================================================
   نئوتسک v3 — تست‌های واحد (بدون وابستگی، فقط Node)
   اجرا:  npm test   یا  node --test
   ============================================================ */
import test from "node:test";
import assert from "node:assert/strict";
import {
  createStore,
  defaultAppState,
  actions,
  habitActions,
  selectors,
  habitSelectors,
  persistState,
  loadPersistedState,
  buildBackupPayload,
} from "../store.js";
import {
  toFa,
  genId,
  todayStr,
  toLocalDateStr,
  dateOnlyStr,
  isOverdue,
  isDueToday,
  dueStatusClass,
  formatPriorityLabel,
  subtaskStats,
  normalizeSubtasks,
  createTaskObject,
  createHabitObject,
  normalizeHabitRepeatDays,
  calculateStreak,
  calculateCompletionRate,
  getPersianDayOfWeek,
  isHabitDueOnDate,
  validateTaskForm,
} from "../utils.js";
import { PRIORITY_META, STORAGE_KEYS, MESSAGES, DEFAULT_CATEGORIES } from "../constants.js";

/* ---------- شبیه‌سازی localStorage برای تست ذخیره‌سازی ---------- */
const storage = new Map();
globalThis.localStorage = {
  getItem: (k) => (storage.has(k) ? storage.get(k) : null),
  setItem: (k, v) => storage.set(k, String(v)),
  removeItem: (k) => storage.delete(k),
  clear: () => storage.clear(),
};

const freshState = () => ({ ...defaultAppState, tasks: [], habits: [], categories: [...DEFAULT_CATEGORIES] });

/* ================= constants ================= */
test("constants: کلید ذخیره‌سازی عادت‌ها تعریف شده است", () => {
  assert.ok(STORAGE_KEYS.habits);
  assert.equal(STORAGE_KEYS.habits, "neotask_habits_v1");
});

test("constants: پیام تأیید ایمپورت عادت‌ها را هم می‌شمارد", () => {
  const msg = MESSAGES.confirmImport(3, 2, 4);
  assert.ok(msg.includes("3"));
  assert.ok(msg.includes("4"));
});

/* ================= utils ================= */
test("utils: تبدیل اعداد فارسی", () => {
  assert.equal(toFa(1234567890), "۱۲۳۴۵۶۷۸۹۰");
});

test("utils: تولید شناسه یکتا", () => {
  assert.notEqual(genId(), genId());
});

test("utils: تاریخ امروز", () => {
  assert.match(todayStr(), /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(dateOnlyStr("2024-01-05T10:30:00"), "2024-01-05");
});

test("utils: تشخیص عقب افتاده / امروز", () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = toLocalDateStr(yesterday);
  assert.equal(isOverdue({ completed: false, dueDate: y }), true);
  assert.equal(isOverdue({ completed: true, dueDate: y }), false);
  assert.equal(isOverdue({ completed: false, dueDate: null }), false);
  assert.equal(isDueToday({ completed: false, dueDate: todayStr() }), true);
  assert.equal(dueStatusClass({ completed: false, dueDate: y }), "overdue");
});

test("utils: برچسب اولویت", () => {
  const label = formatPriorityLabel("high", PRIORITY_META);
  assert.ok(label.includes("بالا"));
});

test("utils: آمار زیرتسک‌ها", () => {
  const s = { subtasks: [{ done: true }, { done: true }, { done: false }] };
  const { done, total } = subtaskStats(s);
  assert.equal(done, 2);
  assert.equal(total, 3);
  assert.equal(subtaskStats({}).total, 0);
});

test("utils: نرمال‌سازی زیرتسک‌ها", () => {
  const normalized = normalizeSubtasks([{ text: "  الف  " }, { text: "" }, { text: "ب" }]);
  assert.equal(normalized.length, 2);
  assert.ok(normalized.every((s) => s.id));
});

test("utils: ایجاد آبجکت تسک", () => {
  const t = createTaskObject({ title: "  خرید  " });
  assert.ok(t.id);
  assert.equal(t.title, "خرید");
  assert.equal(t.completed, false);
  assert.equal(t.priority, "medium");
});

test("utils: ایجاد و نرمال‌سازی عادت", () => {
  const h = createHabitObject({ title: "  ورزش  " });
  assert.ok(h.id);
  assert.equal(h.title, "ورزش");
  assert.equal(h.archived, false);
  assert.equal(normalizeHabitRepeatDays("daily", []).length, 7);
  assert.deepEqual(normalizeHabitRepeatDays("weekdays", []), [0, 1, 2, 3, 4]);
  assert.deepEqual(normalizeHabitRepeatDays("custom", [0, 2]), [0, 2]);
});

test("utils: روز هفته شمسی (2024-08-05 دوشنبه)", () => {
  // در تقویم ایرانی: 0=شنبه، 1=یکشنبه، 2=دوشنبه، ..., 6=جمعه
  // JavaScript: 0=یکشنبه، 1=دوشنبه، ..., 5=جمعه، 6=شنبه
  // فرمول: (jsDay + 1) % 7
  // 2024-08-05 = دوشنبه → JS day=1 → (1+1)%7 = 2
  assert.equal(getPersianDayOfWeek(new Date(2024, 7, 5)), 2); // دوشنبه
  // 2024-08-09 = جمعه → JS day=5 → (5+1)%7 = 6
  assert.equal(getPersianDayOfWeek(new Date(2024, 7, 9)), 6); // جمعه
});

test("utils: عادت در روز مشخص", () => {
  const h = { repeatDays: [0, 2, 4] };
  assert.equal(isHabitDueOnDate(h, new Date(2024, 7, 5)), true);
});

test("utils: استریک عادت", () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const habit = {
    repeatDays: [0, 1, 2, 3, 4, 5, 6],
    completions: [`${todayStr()}T10:00:00.000Z`, `${toLocalDateStr(yesterday)}T10:00:00.000Z`],
  };
  assert.equal(calculateStreak(habit), 2);

  const onlyToday = { repeatDays: [0, 1, 2, 3, 4, 5, 6], completions: [`${todayStr()}T10:00:00.000Z`] };
  assert.equal(calculateStreak(onlyToday), 1);

  const noComple = { repeatDays: [0, 1, 2, 3, 4, 5, 6], completions: [] };
  assert.equal(calculateStreak(noComple), 0);
});

test("utils: استریک با روزهای تکرار خالی (بدون حلقه بی‌نهایت)", () => {
  // عادت بدون روز تکرار: تکمیل امروز باید استریک ۱ بدهد و برنامه نباید قفل شود
  const noSchedule = { repeatDays: [], completions: [`${todayStr()}T10:00:00.000Z`] };
  assert.equal(calculateStreak(noSchedule), 1);
  assert.equal(calculateStreak({ repeatDays: [], completions: [] }), 0);
});

test("utils: نرخ انجام عادت", () => {
  const empty = { repeatDays: [0, 1, 2, 3, 4, 5, 6], completions: [] };
  assert.equal(calculateCompletionRate(empty), 0);
});

test("utils: اعتبارسنجی عنوان", () => {
  assert.equal(validateTaskForm("   ").valid, false);
  assert.equal(validateTaskForm("").valid, false);
  assert.equal(validateTaskForm("کار جدید").valid, true);
});

/* ================= store: createStore ================= */
test("store: createStore و Observer", () => {
  const s = createStore({ a: 1 });
  let notified = 0;
  const unsub = s.subscribe(() => notified++);
  s.setState({ b: 2 });
  assert.equal(s.getState().b, 2);
  assert.equal(s.getState().a, 1); // ادغام بدون از دست رفتن قبلی
  assert.equal(notified, 1);
  unsub();
  s.setState({ c: 3 });
  assert.equal(notified, 1);
});

/* ================= store: actions ================= */
test("actions: افزودن و تکمیل تسک", () => {
  let state = freshState();
  let r = actions.addTask(state, { title: "الف" });
  state = { ...state, ...r };
  assert.equal(state.tasks.length, 1);
  const id = state.tasks[0].id;

  r = actions.toggleTask(state, id);
  assert.equal(r.tasks[0].completed, true);
});

test("actions: ساخت تسک تکراری هنگام تکمیل", () => {
  let state = freshState();
  let r = actions.addTask(state, { title: "تکراری", repeat: "daily" });
  state = { ...state, ...r };
  const id = state.tasks[0].id;

  r = actions.toggleTask(state, id);
  assert.equal(r.tasks.length, 2); // اصلی + نسخه تکرارشونده
  assert.equal(r.tasks[0].completed, false);
});

test("actions: حذف و بازگردانی", () => {
  let state = freshState();
  let r = actions.addTask(state, { title: "حذف‌شدنی" });
  state = { ...state, ...r };
  const id = state.tasks[0].id;

  r = actions.deleteTask(state, id);
  assert.equal(r.tasks.length, 0);
  assert.ok(r.lastDeleted);

  r = actions.undoDelete({ ...state, ...r });
  assert.equal(r.tasks.length, 1);
  assert.equal(r.lastDeleted, null);
});

test("actions: مدیریت دسته‌ها", () => {
  let state = freshState();
  let r = actions.addCategory(state, "کار جدید");
  state = { ...state, ...r };
  const catId = state.categories.at(-1).id;

  r = actions.addTask(state, { title: "تسک در دسته", categoryId: catId });
  state = { ...state, ...r };
  const taskId = state.tasks[0].id;

  r = actions.deleteCategory(state, catId);
  assert.equal(r.categories.some((c) => c.id === catId), false);
  assert.equal(r.tasks.find((t) => t.id === taskId).categoryId, null);
});

test("selectors: فیلتر و جستجو", () => {
  let state = freshState();
  const add = (title, extra = {}) => {
    const r = actions.addTask(state, { title, ...extra });
    state = { ...state, ...r };
  };
  add("خرید نان");
  add("ارسال ایمیل");
  add("مهم", { priority: "high" });

  assert.equal(selectors.getVisibleTasks({ ...state, searchQuery: "نان" }).length, 1);
  assert.equal(selectors.getVisibleTasks({ ...state, filter: "active" }).length, 3);
  assert.equal(selectors.getVisibleTasks({ ...state, quickFilter: "high" }).length, 1);
});

test("selectors: آمار", () => {
  let state = freshState();
  let r = actions.addTask(state, { title: "انجام شده" });
  state = { ...state, ...r };
  r = actions.toggleTask(state, state.tasks[0].id);
  state = { ...state, ...r };

  const stats = selectors.getStats(state);
  assert.equal(stats.total, 1);
  assert.equal(stats.done, 1);
  assert.equal(stats.percent, 100);
});

/* ================= habitActions / habitSelectors ================= */
test("habitActions: افزودن، تکمیل، بایگانی", () => {
  let state = freshState();
  let r = habitActions.addHabit(state, { title: "نوشیدن آب" });
  state = { ...state, ...r };
  assert.equal(state.habits.length, 1);
  const id = state.habits[0].id;

  r = habitActions.toggleHabitToday(state, id);
  state = { ...state, ...r };
  assert.equal(state.habits[0].completions.length, 1);
  assert.equal(state.habits[0].currentStreak, 1);

  r = habitActions.toggleArchiveHabit(state, id);
  state = { ...state, ...r };
  assert.equal(state.habits[0].archived, true);
});

test("habitSelectors: آمار عادت‌ها", () => {
  let state = freshState();
  let r = habitActions.addHabit(state, {
    title: "ورزش",
    repeatDays: [0, 1, 2, 3, 4, 5, 6],
    repeatType: "daily",
  });
  state = { ...state, ...r };

  const stats = habitSelectors.getHabitStats(state);
  assert.equal(stats.total, 1);
  assert.equal(stats.dueToday, 1);
});

/* ================= اکشن‌های جدید ================= */
test("actions: مرتب‌سازی مجدد (Drag & Drop)", () => {
  let state = freshState();
  for (const title of ["الف", "ب", "ج", "د"]) {
    const r = actions.addTask(state, { title });
    state = { ...state, ...r };
  }
  // ترتیب فعلی: د، ج، ب، الف — فقط «د» و «الف» قابل مشاهده‌اند
  const ids = state.tasks.map((t) => t.id);
  const visibleIds = [ids[0], ids[3]];
  const r = actions.reorderTasks(state, [ids[3], ids[0]]);
  assert.deepEqual(r.tasks.map((t) => t.id), [ids[3], ids[1], ids[2], ids[0]]);
});

test("actions: ثبت و حذف انجام عادت در تاریخ مشخص", () => {
  let state = freshState();
  let r = habitActions.addHabit(state, { title: "ورزش", repeatDays: [0,1,2,3,4,5,6] });
  state = { ...state, ...r };
  const id = state.habits[0].id;

  // ثبت در دیروز
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = toLocalDateStr(yesterday);

  r = habitActions.addCompletion(state, id, y);
  state = { ...state, ...r };
  assert.equal(state.habits[0].completions.length, 1);
  assert.ok(state.habits[0].completions[0].startsWith(y));

  // ثبت تکراری باید بی‌اثر باشد
  r = habitActions.addCompletion(state, id, y);
  state = { ...state, ...r };
  assert.equal(state.habits[0].completions.length, 1);

  // حذف
  r = habitActions.removeCompletion(state, id, y);
  state = { ...state, ...r };
  assert.equal(state.habits[0].completions.length, 0);
});

test("actions: تغییر تب ناوبری و حالت فوکوس", () => {
  let state = freshState();
  state = { ...state, ...actions.setNavTab(state, "habits") };
  assert.equal(state.navTab, "habits");
  state = { ...state, ...actions.toggleFocusMode(state) };
  assert.equal(state.focusMode, true);
  state = { ...state, ...actions.toggleFocusMode(state) };
  assert.equal(state.focusMode, false);
});

/* ================= backup ================= */
test("backup: باید شامل عادت‌ها باشد", () => {
  const state = { ...freshState(), habits: [{ id: "h1", title: "عادت" }], tasks: [], categories: [] };
  const payload = buildBackupPayload(state);
  assert.ok(Array.isArray(payload.habits));
  assert.equal(payload.habits.length, 1);
  assert.equal(payload.app, "neotask");
});

/* ================= persistence round-trip ================= */
test("persistence: ذخیره و بازیابی کامل (با عادت)", () => {
  let state = freshState();
  let r = actions.addTask(state, { title: "تسک ذخیره" });
  state = { ...state, ...r };
  r = habitActions.addHabit(state, { title: "عادت ذخیره" });
  state = { ...state, ...r };

  const res = persistState(state);
  assert.equal(res.success, true);

  const loaded = loadPersistedState();
  assert.equal(loaded.tasks.length, 1);
  assert.equal(loaded.habits.length, 1);
  assert.ok(loaded.categories.length >= 4);
});



