/* ============================================================
   نئوتسک — رندر سایدبار (Sidebar Rendering)
   ============================================================ */

import { store, selectors } from "../../store.js";
import { SELECTORS } from "../../constants.js";
import { $, $$, escapeHtml, toFa } from "../../utils.js";

/** رندر لیست دسته‌بندی‌ها */
export function renderSidebarTasks() {
  const state = store.getState();
  const container = $(SELECTORS.categoryList);
  if (!container) return;

  const allCat = {
    id: null,
    name: "همه دسته‌ها",
    color: "#a855f7",
    icon: "🗂️",
  };

  const items = [allCat, ...state.categories];
  const categoryCounts = selectors.getCategoryCounts(state);

  container.innerHTML = items
    .map((cat) => {
      const count =
        cat.id === null
          ? state.tasks.filter((t) => !t.completed).length
          : categoryCounts[cat.id] || 0;

      return `
        <li>
          <div class="filter-item ${state.categoryFilter === cat.id ? "active" : ""}"
               data-cat-id="${cat.id ?? ""}">
            <span class="filter-label">
              <span class="dot" style="background: ${cat.color}; box-shadow: 0 0 8px ${cat.color}"></span>
              <span>${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</span>
            </span>
            <span class="filter-count">${toFa(count)}</span>
            ${
              cat.id
                ? `<span class="cat-actions">
                     <button class="cat-action-btn edit" data-edit-cat="${cat.id}" title="ویرایش دسته">✏️</button>
                     <button class="cat-action-btn delete" data-del-cat="${cat.id}" title="حذف دسته">🗑️</button>
                   </span>`
                : ""
            }
          </div>
        </li>
      `;
    })
    .join("");
}

/** تولید HTML گزینه‌های دسته (مشترک بین مودال‌ها) */
function buildCategoryOptions(categories, emptyLabel) {
  return (
    `<option value="">${escapeHtml(emptyLabel)}</option>` +
    categories
      .map((c) => `<option value="${c.id}">${escapeHtml(c.icon)} ${escapeHtml(c.name)}</option>`)
      .join("")
  );
}

/** رندر گزینه‌های دسته در مودال تسک */
export function renderCategoryOptions(selectEl) {
  const state = store.getState();
  if (selectEl) selectEl.innerHTML = buildCategoryOptions(state.categories, "بدون دسته");
}

/** رندر گزینه‌های دسته در مودال عادت */
export function renderHabitCategoryOptions(selectEl) {
  const state = store.getState();
  if (selectEl) selectEl.innerHTML = buildCategoryOptions(state.categories, "بدون دسته");
}

/** رندر فیلتر دسته‌بندی عادت‌ها در سایدبار */
export function renderHabitCategoryFilter() {
  const state = store.getState();
  const selectEl = $(SELECTORS.habitCategoryFilter);
  if (!selectEl) return;

  const current = state.habitCategoryFilter;
  selectEl.innerHTML =
    `<option value="">همه دسته‌ها</option>` +
    state.categories
      .map((c) => `<option value="${c.id}" ${c.id === current ? "selected" : ""}>${escapeHtml(c.icon)} ${escapeHtml(c.name)}</option>`)
      .join("");
}

/** همگام‌سازی وضعیت فعال فیلترهای عادت در سایدبار */
export function renderHabitSidebarFilters() {
  const state = store.getState();

  // تب‌های فیلتر (همه / فعال / بایگانی)
  $$(SELECTORS.habitFilterTabs).forEach((btn) => {
    const isActive = btn.dataset.habitFilter === state.habitFilter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  // فیلتر دسته
  renderHabitCategoryFilter();

  // مرتب‌سازی
  const sortSelect = $(SELECTORS.habitSortSelect);
  if (sortSelect) sortSelect.value = state.habitSortBy || "streak";

  // حالت نمایش
  $$(SELECTORS.viewModeBtns).forEach((btn) => {
    const isActive = btn.dataset.viewMode === state.habitViewMode;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive);
  });
}
