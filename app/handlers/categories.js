/* ============================================================
   نئوتسک — هندلرهای دسته‌بندی (Category Handlers)
   ============================================================ */

import { store, actions } from "../../store.js";
import { MESSAGES } from "../../constants.js";
import { $, showToast } from "../../utils.js";
import { renderAll } from "../main.js";

/** افزودن دسته */
export function handleAddCategory() {
  const name = prompt("نام دسته جدید:");
  if (!name || !name.trim()) return;

  const state = store.getState();
  const result = actions.addCategory(state, name.trim());
  store.setState(result);
  persistAndRender();
  showToast(MESSAGES.categoryAdded, "success", name.trim());
}

/** ویرایش دسته */
export function handleEditCategory(id) {
  const state = store.getState();
  const cat = state.categories.find((c) => c.id === id);
  if (!cat) return;

  const name = prompt("نام جدید دسته:", cat.name);
  if (!name || !name.trim()) return;

  const result = actions.updateCategory(state, id, name.trim());
  store.setState(result);
  persistAndRender();
  showToast(MESSAGES.categoryUpdated, "info");
}

/** حذف دسته */
export function handleDeleteCategory(id) {
  const state = store.getState();
  const cat = state.categories.find((c) => c.id === id);
  if (!cat) return;

  if (!confirm(MESSAGES.confirmDeleteCategory(cat.name))) return;

  const result = actions.deleteCategory(state, id);
  store.setState(result);
  persistAndRender();
  showToast(MESSAGES.categoryDeleted, "info");
}

/** ذخیره و رندر مجدد */
function persistAndRender() {
  renderAll();
}