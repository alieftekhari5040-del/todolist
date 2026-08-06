/* ============================================================
   نئوتسک — هندلرهای بکاپ/ایمپورت (Backup/Import Handlers)
   ============================================================ */

import { store, actions, buildBackupPayload } from "../../store.js";
import { MESSAGES } from "../../constants.js";
import { showToast, todayStr } from "../../utils.js";
import { renderAll } from "../main.js";

/** دانلود بکاپ */
export function downloadBackup() {
  const state = store.getState();
  const data = buildBackupPayload(state);

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `neotask-backup-${todayStr()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(MESSAGES.backupDownloaded, "success");
}

/** بازیابی بکاپ */
export function importBackup(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || !Array.isArray(data.tasks)) {
        throw new Error("فرمت فایل نامعتبر است");
      }

      if (
        !confirm(
          MESSAGES.confirmImport(
            data.tasks.length,
            (data.categories || []).length,
            (data.habits || []).length
          )
        )
      )
        return;

      const state = store.getState();
      const result = actions.hydrate(state, {
        tasks: data.tasks,
        categories: data.categories,
        habits: Array.isArray(data.habits) ? data.habits : [],
        view: {},
      });
      store.setState(result);
      persistAndRender();
      showToast(MESSAGES.backupRestored, "success");
    } catch (err) {
      console.error("خطا در ایمپورت:", err);
      showToast(MESSAGES.importError, "error");
    }
  };
  reader.readAsText(file);
}

/** ذخیره و رندر مجدد */
function persistAndRender() {
  renderAll();
}
