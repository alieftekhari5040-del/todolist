/* ============================================================
   نئوتسک — Event Listeners (Sidebar + Habit Actions)
   ============================================================ */

import { $ } from "../../utils.js";
import { SELECTORS } from "../../constants.js";
import { handleCategoryFilterChange } from "../handlers/ui.js";
import { handleEditCategory, handleDeleteCategory } from "../handlers/categories.js";
import { handleToggleHabit, handleEditHabit, handleArchiveHabit, handleDeleteHabit } from "../handlers/habits.js";

export function initSidebarEvents() {
  // دیلیگیشن سایدبار تسک‌ها: فیلتر دسته + ویرایش/حذف دسته
  const categoryList = $(SELECTORS.categoryList);
  if (categoryList) {
    categoryList.addEventListener("click", (e) => {
      const editCatBtn = e.target.closest("[data-edit-cat]");
      if (editCatBtn) {
        handleEditCategory(editCatBtn.dataset.editCat);
        return;
      }

      const delCatBtn = e.target.closest("[data-del-cat]");
      if (delCatBtn) {
        handleDeleteCategory(delCatBtn.dataset.delCat);
        return;
      }

      const catItem = e.target.closest("[data-cat-id]");
      if (catItem) {
        handleCategoryFilterChange(catItem.dataset.catId || null);
      }
    });
  }

  // دیلیگیشن لیست عادت‌ها: انجام / ویرایش / بایگانی / حذف
  const habitList = $(SELECTORS.habitList);
  if (habitList) {
    habitList.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-habit]");
      const editBtn = e.target.closest("[data-edit-habit]");
      const archiveBtn = e.target.closest("[data-archive-habit]");
      const deleteBtn = e.target.closest("[data-del-habit]");

      if (toggleBtn) handleToggleHabit(toggleBtn.dataset.toggleHabit);
      else if (editBtn) handleEditHabit(editBtn.dataset.editHabit);
      else if (archiveBtn) handleArchiveHabit(archiveBtn.dataset.archiveHabit);
      else if (deleteBtn) handleDeleteHabit(deleteBtn.dataset.delHabit);
    });
  }
}
