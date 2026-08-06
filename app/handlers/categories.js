/* ============================================================
   نئوتسک — هندلرهای دسته‌بندی (Category Handlers)
   ============================================================ */

import { store, actions } from "../../store.js";
import { MESSAGES } from "../../constants.js";
import { showToast } from "../../utils.js";

/** افزودن دسته‌بندی جدید */
export function handleAddCategory() {
  const name = prompt("نام دسته جدید:");
  if (!name || !name.trim()) return;

  const result = actions.addCategory(store.getState(), name.trim());
  store.setState(result);
  showToast(MESSAGES.categoryAdded, "success", name.trim());
}

/** ویرایش نام دسته‌بندی */
export function handleEditCategory(id) {
  const cat = store.getState().categories.find((c) => c.id === id);
  if (!cat) return;

  const name = prompt("نام جدید دسته:", cat.name);
  if (!name || !name.trim()) return;

  const result = actions.updateCategory(store.getState(), id, name.trim());
  store.setState(result);
  showToast(MESSAGES.categoryUpdated, "info", name.trim());
}

/** حذف دسته‌بندی (تسک‌های آن بدون دسته می‌شوند) */
export function handleDeleteCategory(id) {
  const cat = store.getState().categories.find((c) => c.id === id);
  if (!cat) return;

  if (!confirm(MESSAGES.confirmDeleteCategory(cat.name))) return;

  const result = actions.deleteCategory(store.getState(), id);
  store.setState(result);
  showToast(MESSAGES.categoryDeleted, "info", cat.name);
}
