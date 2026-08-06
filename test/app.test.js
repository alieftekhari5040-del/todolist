/* ============================================================
   نئوتسک — تست یکپارچه‌سازی رابط کاربری (Integration Test)
   اجرای برنامه در jsdom: رندر، رویدادها، اکشن‌ها و ذخیره‌سازی
   ============================================================ */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { JSDOM } from "jsdom";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const html = readFileSync(join(ROOT, "index.html"), "utf8");

let dom;
let window;
let document;
let store;
let actions;
let habitActions;
let selectors;
let habitSelectors;
let persistState;
let loadPersistedState;
let renderAll;

/** انتظار برای یک فریم رندر (اشتراک استور با rAF رندر می‌کند) */
async function flush() {
  await new Promise((r) => window.requestAnimationFrame(() => r()));
  await new Promise((r) => window.requestAnimationFrame(() => r()));
}

/** راه‌اندازی محیط DOM و برنامه (یک بار برای همه‌ی تست‌ها) */
test.before(async () => {
  dom = new JSDOM(html, {
    url: "http://localhost/",
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
  window = dom.window;
  document = window.document;

  // Stub برای APIهایی که jsdom پیاده نمی‌کند
  window.confirm = () => true;
  window.prompt = () => "دسته تست";
  window.URL.createObjectURL = () => "blob:test";
  window.URL.revokeObjectURL = () => {};

  // اتصال به global برای ماژول‌های ES
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.localStorage = window.localStorage;
  globalThis.confirm = window.confirm;
  globalThis.prompt = window.prompt;
  globalThis.requestAnimationFrame = window.requestAnimationFrame.bind(window);
  globalThis.FormData = window.FormData;
  globalThis.FileReader = window.FileReader;
  globalThis.Blob = window.Blob;
  globalThis.URL = window.URL;

  ({ store, actions, habitActions, selectors, habitSelectors, persistState, loadPersistedState } = await import("../store.js"));
  ({ renderAll } = await import("../app/main.js"));
});

/** پاک‌سازی state و localStorage بین تست‌ها */
async function reset() {
  store.setState({
    tasks: [],
    habits: [],
    categories: store.getState().categories.length ? store.getState().categories : undefined,
    filter: "all",
    quickFilter: "all",
    categoryFilter: null,
    searchQuery: "",
    sortBy: "created",
    focusMode: false,
    lastDeleted: null,
    navTab: "tasks",
    habitFilter: "all",
    habitCategoryFilter: null,
    habitViewMode: "today",
    habitSortBy: "streak",
  });
  localStorage.clear();
  renderAll();
  await flush();
}

/** افزودن سریع تسک از باکس */
function quickAdd(title) {
  const input = document.querySelector("#quickAddInput");
  input.value = title;
  document.querySelector("#quickAddForm").dispatchEvent(new window.Event("submit", { cancelable: true }));
}

test("برنامه راه‌اندازی می‌شود و بخش‌های اصلی رندر می‌شوند", async () => {
  await reset();

  // تاریخ امروز
  assert.ok(document.querySelector("#todayDate").textContent.length > 3);

  // دسته‌بندی‌های پیش‌فرض + «همه دسته‌ها»
  assert.equal(document.querySelectorAll("#categoryList .filter-item").length, 5);

  // تب‌های فیلتر
  assert.equal(document.querySelectorAll("#filterTabs .filter-tab").length, 3);

  // فیلترهای سریع
  assert.equal(document.querySelectorAll("#quickFilters .filter-item").length, 5);

  // آمار
  assert.equal(document.querySelector("#statTotal").textContent, "۰");
  assert.equal(document.querySelector("#statDone").textContent, "۰");
  assert.equal(document.querySelector("#statPercent").textContent, "۰٪");

  // API اشکال‌زدایی
  assert.ok(window.Neotask?.store);
});

test("افزودن سریع تسک، تکمیل و آمار به‌روز می‌شوند", async () => {
  await reset();

  quickAdd("خرید نان");
  await flush();

  assert.equal(store.getState().tasks.length, 1);
  assert.equal(document.querySelectorAll("#taskList .task-item").length, 1);
  assert.equal(document.querySelector("#statTotal").textContent, "۱");
  assert.equal(document.querySelector("#tasksBadge").textContent, "۱");

  // تکمیل تسک
  document.querySelector("[data-toggle-task]").click();
  await flush();

  assert.equal(store.getState().tasks[0].completed, true);
  assert.equal(document.querySelectorAll("#taskList .completed-task").length, 1);
  assert.equal(document.querySelector("#statDone").textContent, "۱");
  assert.equal(document.querySelector("#statPercent").textContent, "۱۰۰٪");
});

test("فیلتر و جستجو روی state و UI اثر می‌گذارند", async () => {
  await reset();

  quickAdd("خرید نان");
  quickAdd("ارسال ایمیل");
  await flush();

  // جستجو
  store.setState({ searchQuery: "نان" });
  await flush();
  assert.equal(document.querySelectorAll("#taskList .task-item").length, 1);

  // پاک‌سازی جستجو + فیلتر «انجام شده»
  store.setState({ searchQuery: "", filter: "completed" });
  await flush();
  assert.equal(document.querySelectorAll("#taskList .task-item").length, 0);
  assert.ok(!document.querySelector("#emptyState").hidden);

  // فیلتر «در انتظار»
  store.setState({ filter: "active" });
  await flush();
  assert.equal(document.querySelectorAll("#taskList .task-item").length, 2);
});

test("مودال تسک: افزودن با زیرتسک", async () => {
  await reset();

  // باز کردن مودال با میان‌بر N
  document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "n" }));
  assert.ok(document.querySelector("#taskModal").classList.contains("open"));

  // گزینه‌های دسته در مودال
  assert.equal(document.querySelectorAll("#taskCategory option").length, 5);

  // افزودن زیرتسک با Enter
  const subInput = document.querySelector("#subtaskNewInput");
  subInput.value = "تماس با نانوایی";
  subInput.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Enter" }));
  assert.equal(document.querySelectorAll("#subtaskInputs .subtask-chip").length, 1);

  // پر کردن فرم و ذخیره
  document.querySelector("#taskTitle").value = "تسک کامل";
  document.querySelector("#taskForm").dispatchEvent(new window.Event("submit", { cancelable: true }));
  await flush();

  assert.equal(store.getState().tasks.length, 1);
  assert.equal(store.getState().tasks[0].subtasks.length, 1);
  assert.ok(!document.querySelector("#taskModal").classList.contains("open"));
  assert.ok(document.querySelector("#taskList").textContent.includes("تماس با نانوایی"));
});

test("عادت: افزودن، تکمیل امروز و بایگانی", async () => {
  await reset();

  // افزودن عادت از طریق مودال
  document.querySelector("#addHabitBtn").click();
  assert.ok(document.querySelector("#habitModal").classList.contains("open"));
  assert.equal(document.querySelectorAll("#habitCategory option").length, 5);

  document.querySelector("#habitTitle").value = "نوشیدن آب";
  document.querySelector("#habitForm").dispatchEvent(new window.Event("submit", { cancelable: true }));
  await flush();

  assert.equal(store.getState().habits.length, 1);
  assert.ok(!document.querySelector("#habitModal").classList.contains("open"));
  assert.equal(document.querySelectorAll("#habitList .habit-item").length, 1);

  // تکمیل امروز
  document.querySelector("[data-toggle-habit]").click();
  await flush();
  assert.equal(store.getState().habits[0].completions.length, 1);
  assert.equal(store.getState().habits[0].currentStreak, 1);
  assert.ok(document.querySelector("[data-toggle-habit]")?.closest(".habit-item")?.classList.contains("completed"));

  // بایگانی
  document.querySelector("[data-archive-habit]").click();
  await flush();
  assert.equal(store.getState().habits[0].archived, true);
});

test("نمای هفته تقویم را نشان می‌دهد", async () => {
  await reset();

  store.setState(habitActions.addHabit(store.getState(), { title: "ورزش", repeatType: "daily", repeatDays: [0,1,2,3,4,5,6] }));
  await flush();

  document.querySelector('[data-view-mode="week"]').click();
  await flush();

  assert.equal(document.querySelector("#habitsSectionTitle").textContent, "برنامه هفتگی");
  assert.ok(!document.querySelector("#habitWeekCalendar").hidden);
  assert.equal(document.querySelectorAll("#habitWeekCalendar .week-calendar-day").length, 7);
});

test("ناوبری بین تسک‌ها و عادت‌ها", async () => {
  await reset();

  document.querySelector('.nav-tab[data-view="habits"]').click();
  assert.equal(store.getState().navTab, "habits");
  assert.equal(document.querySelector("#habitsContent").hidden, false);
  assert.equal(document.querySelector("#tasksContent").hidden, true);

  document.querySelector('.nav-tab[data-view="tasks"]').click();
  assert.equal(document.querySelector("#tasksContent").hidden, false);
});

test("ذخیره‌سازی و بازیابی کامل (با عادت)", async () => {
  await reset();

  store.setState(actions.addTask(store.getState(), { title: "تسک ذخیره" }));
  store.setState(habitActions.addHabit(store.getState(), { title: "عادت ذخیره" }));

  persistState(store.getState());
  const loaded = loadPersistedState();
  assert.equal(loaded.tasks.length, 1);
  assert.equal(loaded.habits.length, 1);
  assert.ok(loaded.categories.length >= 4);
});

test("Drag & Drop ترتیب تسک‌ها را تغییر می‌دهد", async () => {
  await reset();

  quickAdd("اول");
  quickAdd("دوم");
  quickAdd("سوم");
  await flush();

  assert.deepEqual(store.getState().tasks.map((t) => t.title), ["سوم", "دوم", "اول"]);

  // شبیه‌سازی drop: «سوم» روی «اول»
  const items = document.querySelectorAll("#taskList .task-item");
  const dragEvt = (type, item) => {
    const evt = new window.Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(evt, "target", { value: item });
    evt.dataTransfer = { effectAllowed: "", setData: () => {} };
    return evt;
  };
  items[0].dispatchEvent(dragEvt("dragstart", items[0]));
  items[2].dispatchEvent(dragEvt("drop", items[2]));
  items[0].dispatchEvent(dragEvt("dragend", items[0]));
  await flush();

  assert.deepEqual(store.getState().tasks.map((t) => t.title), ["دوم", "اول", "سوم"]);
});
