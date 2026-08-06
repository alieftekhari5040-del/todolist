/* ============================================================
   نئوتسک — Event Listeners (UI Controls)
   ============================================================ */

import { $, $$ } from "../utils.js";
import { SELECTORS } from "../constants.js";
import { handleAddHabit } from "../handlers/habits.js";
import { handleAddCategory } from "../handlers/categories.js";
import { downloadBackup, importBackup } from "../handlers/backup.js";
import { handleNavTabChange, handleFilterChange, handleQuickFilterChange, handleSortChange, handleCategoryFilterChange, handleSearch, handleHabitFilterChange, handleHabitCategoryFilterChange, handleHabitSortChange, handleHabitViewModeChange, handleFocusModeToggle } from "../handlers/ui.js";

export function initUIEvents() {
  // دکمه افزودن عادت
  const addHabitBtn = $("#addHabitBtn");
  if (addHabitBtn) addHabitBtn.addEventListener("click", handleAddHabit);

  // دکمه افزودن دسته
  const addCategoryBtn = $(SELECTORS.addCategoryBtn);
  if (addCategoryBtn) addCategoryBtn.addEventListener("click", handleAddCategory);

  // بکاپ/ایمپورت
  const btnBackup = $(SELECTORS.btnBackup);
  const btnImport = $(SELECTORS.btnImport);
  const importFile = $(SELECTORS.importFile);

  if (btnBackup) btnBackup.addEventListener("click", downloadBackup);
  if (btnImport) btnImport.addEventListener("click", () => importFile?.click());
  if (importFile) {
    importFile.addEventListener("change", (e) => {
      if (e.target.files[0]) importBackup(e.target.files[0]);
      e.target.value = "";
    });
  }

  // ناوبری
  $$(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => handleNavTabChange(btn.dataset.tab));
  });

  // فیلترها
  const filterTabs = $(SELECTORS.filterTabs);
  if (filterTabs) {
    filterTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (btn) handleFilterChange(btn.dataset.filter);
    });
  }

  const quickFilters = $(SELECTORS.quickFilters);
  if (quickFilters) {
    quickFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-filter]");
      if (btn) handleQuickFilterChange(btn.dataset.quickFilter);
    });
  }

  const sortSelect = $(SELECTORS.sortSelect);
  if (sortSelect) {
    sortSelect.addEventListener("change", () => handleSortChange(sortSelect.value));
  }

  const categoryList = $(SELECTORS.categoryList);
  if (categoryList) {
    categoryList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (btn) handleCategoryFilterChange(btn.dataset.category);
    });
  }

  const searchInput = $(SELECTORS.searchInput);
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => handleSearch(searchInput.value), 150);
    });
  }

  // فیلترهای عادت
  $$(".habit-filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => handleHabitFilterChange(btn.dataset.filter));
  });

  const habitCategoryFilter = $("#habitCategoryFilter");
  if (habitCategoryFilter) {
    habitCategoryFilter.addEventListener("change", () => handleHabitCategoryFilterChange(habitCategoryFilter.value));
  }

  const habitSortSelect = $("#habitSortSelect");
  if (habitSortSelect) {
    habitSortSelect.addEventListener("change", () => handleHabitSortChange(habitSortSelect.value));
  }

  $$(".view-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleHabitViewModeChange(btn.dataset.mode));
  });

  // حالت تمرکز
  const focusModeBtn = $(SELECTORS.focusModeBtn);
  if (focusModeBtn) {
    focusModeBtn.addEventListener("click", handleFocusModeToggle);
  }
}