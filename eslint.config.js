import js from "@eslint/js";

/* Globalهای مرورگر برای کد سمت کلاینت */
const browserGlobals = {
  window: "readonly",
  document: "readonly",
  localStorage: "readonly",
  console: "readonly",
  URL: "readonly",
  Blob: "readonly",
  FileReader: "readonly",
  FormData: "readonly",
  CustomEvent: "readonly",
  Event: "readonly",
  setTimeout: "readonly",
  clearTimeout: "readonly",
  setInterval: "readonly",
  clearInterval: "readonly",
  requestAnimationFrame: "readonly",
  confirm: "readonly",
  prompt: "readonly",
  alert: "readonly",
};

/* Globalهای Node برای سرور توسعه و تست‌ها */
const nodeGlobals = {
  process: "readonly",
  console: "readonly",
  URL: "readonly",
  setTimeout: "readonly",
  clearTimeout: "readonly",
};

export default [
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      // ریفکتور ماژولار نیمه‌تمام (legacy) — تا تصمیم نهایی (حذف یا تکمیل) از lint مستثنی است.
      // کد محصول فعلی کاملاً از app.js اجرا می‌شود. مراجعه: CHANGELOG → Unreleased.
      "app/**",
    ],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: browserGlobals,
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
      semi: ["error", "always"],
      quotes: ["warn", "double", { allowTemplateLiterals: true }],
    },
  },
  {
    files: ["server/**/*.js", "test/**/*.js"],
    languageOptions: {
      globals: { ...browserGlobals, ...nodeGlobals },
    },
  },
];
