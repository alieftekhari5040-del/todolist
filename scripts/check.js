/* ============================================================
   نئوتسک — بررسی سلامت پروژه
   اجرا:  npm run check
   - بررسی syntax همه‌ی فایل‌های JS
   - بررسی اینکه همه‌ی import ها به فایل‌های موجود اشاره می‌کنند
   - بررسی ارجاع‌ها به ماژول قدیمی app.js (کد مرده)
   ============================================================ */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

/** جمع‌آوری همه‌ی فایل‌های JS پروژه (به‌جز node_modules) */
function collectJs(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) collectJs(full, acc);
    else if (entry.name.endsWith(".js")) acc.push(full);
  }
  return acc;
}

const files = collectJs(ROOT);
console.log(`📦 بررسی ${files.length} فایل جاوااسکریپت...`);

// 1) Syntax check
for (const file of files) {
  const rel = relative(ROOT, file);
  const res = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (res.status !== 0) {
    errors.push(`syntax: ${rel}\n${res.stderr}`);
  }
}

// 2) Import resolution
for (const file of files) {
  const src = readFileSync(file, "utf8");
  const re = /from\s*["']([^"']+)["']|import\s*["']([^"']+)["']/g;
  let m;
  while ((m = re.exec(src))) {
    const spec = m[1] || m[2];
    if (!spec.startsWith(".")) continue;
    const target = resolve(dirname(file), spec);
    if (!existsSync(target)) {
      errors.push(`import: ${relative(ROOT, file)} -> «${spec}» پیدا نشد`);
    }
  }
}

// 3) کد مرده: ارجاع به app.js قدیمی
for (const file of files.concat(readdirSync(ROOT).filter((f) => f.endsWith(".html")))) {
  const full = join(ROOT, file);
  if (!existsSync(full)) continue;
  const src = readFileSync(full, "utf8");
  if (/["']app\.js["']/.test(src)) {
    errors.push(`dead-code: ارجاع به app.js قدیمی در ${relative(ROOT, full)}`);
  }
}

if (errors.length > 0) {
  console.error(`\n❌ ${errors.length} مشکل پیدا شد:\n`);
  for (const e of errors) console.error(`  - ${e}\n`);
  process.exit(1);
}

console.log("✅ همه‌چیز سالم است: syntax، import ها و معماری.");
