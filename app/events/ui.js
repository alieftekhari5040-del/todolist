/* ============================================================
   نئوتسک — Event Listeners (UI Controls)
   ============================================================ */

import { $, $$ } from "../../utils.js";
import { SELECTORS } from "../../constants.js";
import { handleAddHabit, handleHabitSearch } from "../handlers/habits.js";
import { handleAddCategory } from "../handlers/categories.js";
import { downloadBackup, importBackup } from "../handlers/backup.js";
import {
  handleNavTabChange,
  handleFilterChange,
  handleQuickFilterChange,
  handleSortChange,
  handleCategoryFilterChange,
  handleSearch,
  handleHabitFilterChange,
  handleHabitCategoryFilterChange,
  handleHabitSortChange,
  handleHabitViewModeChange,
  handleFocusModeToggle,
} from "../handlers/ui.js";

export function initUIEvents() {
  // ناوبری اصلی (تسک‌ها / عادت‌ها)
  $$(SELECTORS.navTabs).forEach((btn) => {
    btn.addEventListener("click", () => handleNavTabChange(btn.dataset.view));
  });

  // افزودن عادت (سایدبار عادت‌ها)
  const addHabitBtn = $(SELECTORS.addHabitBtn);
  if (addHabitBtn) addHabitBtn.addEventListener("click", handleAddHabit);

  // افزودن دسته (سایدبار تسک‌ها)
  const addCategoryBtn = $(SELECTORS.addCategoryBtn);
  if (addCategoryBtn) addCategoryBtn.addEventListener("click", handleAddCategory);

  // بکاپ و بازیابی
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

  // تب‌های فیلتر وضعیت
  const filterTabs = $(SELECTORS.filterTabs);
  if (filterTabs) {
    filterTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter-tab]");
      if (btn) handleFilterChange(btn.dataset.filterTab);
    });
  }

  // فیلترهای سریع
  const quickFilters = $(SELECTORS.quickFilters);
  if (quickFilters) {
    quickFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-filter]");
      if (btn) handleQuickFilterChange(btn.dataset.quickFilter);
    });
  }

  // مرتب‌سازی
  const sortSelect = $(SELECTORS.sortSelect);
  if (sortSelect) sortSelect.addEventListener("change", () => handleSortChange(sortSelect.value));

  // جستجوی تسک‌ها (debounce)
  const searchInput = $(SELECTORS.searchInput);
  if (searchInput) {
    let timeoutId;
    searchInput.addEventListener("input", () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => handleSearch(searchInput.value), 150);
    });
  }

  // فیلترهای عادت
  $$(SELECTORS.habitFilterTabs).forEach((btn) => {
    btn.addEventListener("click", () => handleHabitFilterChange(btn.dataset.habitFilter));
  });

  const habitCategoryFilter = $(SELECTORS.habitCategoryFilter);
  if (habitCategoryFilter) {
    habitCategoryFilter.addEventListener("change", () => handleHabitCategoryFilterChange(habitCategoryFilter.value));
  }

  const habitSortSelect = $(SELECTORS.habitSortSelect);
  if (habitSortSelect) {
    habitSortSelect.addEventListener("change", () => handleHabitSortChange(habitSortSelect.value));
  }

  // حالت نمایش عادت‌ها (امروز / هفته / ماه)
  $$(SELECTORS.viewModeBtns).forEach((btn) => {
    btn.addEventListener("click", () => handleHabitViewModeChange(btn.dataset.viewMode));
  });

  // حالت فوکوس
  const focusModeBtn = $(SELECTORS.focusModeBtn);
  if (focusModeBtn) focusModeBtn.addEventListener("click", handleFocusModeToggle);

  // جستجوی عادت‌ها
  const habitSearchInput = $(SELECTORS.habitSearchInput);
  if (habitSearchInput) {
    let timeoutId;
    habitSearchInput.addEventListener("input", () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => handleHabitSearch(habitSearchInput.value), 150);
    });
  }
}
