/* ============================================================
   نئوتسک — Event Listeners (Sidebar)
   ============================================================ */

import { $, $$ } from "./utils.js";
import { handleCategoryFilterChange } from "./handlers/ui.js";
import { handleToggleHabit, handleEditHabit, handleArchiveHabit, handleDeleteHabit } from "./handlers/habits.js";

export function initSidebarEvents() {
  // دیلیگیشن برای سایدبار تسک‌ها
  const sidebarTasks = $("#sidebarTasks");
  if (sidebarTasks) {
    sidebarTasks.addEventListener("click", (e) => {
      const catBtn = e.target.closest(".sidebar-category");
      if (catBtn) {
        const catId = catBtn.dataset.categoryId;
        handleCategoryFilterChange(catId === "uncategorized" ? null : catId);
      }
    });
  }

  // دیلیگیشن برای سایدبار عادت‌ها
  const sidebarHabits = $("#sidebarHabits");
  if (sidebarHabits) {
    sidebarHabits.addEventListener("click", (e) => {
      const habitItem = e.target.closest(".sidebar-habit");
      if (habitItem) {
        const habitId = habitItem.dataset.habitId;
        const habitCard = document.querySelector(`[data-habit-id="${habitId}"]`);
        if (habitCard) habitCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  // دیلیگیشن برای لیست عادت‌ها
  const habitsGrid = $("#habitsGrid");
  const habitsList = $("#habitsList");
  const habitWeekCalendar = $("#habitWeekCalendar");

  [habitsGrid, habitsList, habitWeekCalendar].forEach((container) => {
    if (container) {
      container.addEventListener("click", (e) => {
        const toggleBtn = e.target.closest("[data-habit-toggle]");
        const editBtn = e.target.closest("[data-habit-edit]");
        const archiveBtn = e.target.closest("[data-habit-archive]");
        const deleteBtn = e.target.closest("[data-habit-delete]");
        const weekCell = e.target.closest(".habit-week-cell");

        if (toggleBtn) handleToggleHabit(toggleBtn.dataset.habitToggle);
        else if (editBtn) handleEditHabit(editBtn.dataset.habitEdit);
        else if (archiveBtn) handleArchiveHabit(archiveBtn.dataset.habitArchive);
        else if (deleteBtn) handleDeleteHabit(deleteBtn.dataset.habitDelete);
        else if (weekCell && !weekCell.disabled) {
          const habitId = weekCell.dataset.habitId;
          const date = weekCell.dataset.date;
          handleHabitWeekCellClick(habitId, date);
        }
      });
    });
  });
}

function handleHabitWeekCellClick(habitId, date) {
  import("./store.js").then(({ store, habitActions }) => {
    const state = store.getState();
    const habit = state.habits.find((h) => h.id === habitId);
    if (!habit) return;

    const isCompleted = habit.completions?.includes(date) || false;
    let result;
    if (isCompleted) {
      result = habitActions.removeCompletion(state, habitId, date);
    } else {
      result = habitActions.addCompletion(state, habitId, date);
    }
    store.setState(result);
    import("./main.js").then(({ persistAndRender }) => persistAndRender());
    import("./utils.js").then(({ showToast }) => {
      import("./constants.js").then(({ MESSAGES }) => {
        showToast(isCompleted ? MESSAGES.habitUncompleted : MESSAGES.habitCompleted, "success");
      });
    });
  });
}