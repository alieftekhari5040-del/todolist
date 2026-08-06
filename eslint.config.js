import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        console: "readonly",
        URL: "readonly",
        Blob: "readonly",
        FileReader: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        requestAnimationFrame: "readonly",
        confirm: "readonly",
        prompt: "readonly",
        CustomEvent: "readonly",
        FormData: "readonly",
        fetch: "readonly",
        navigator: "readonly",
        crypto: "readonly",
        process: "readonly",
      },
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
      "semi": ["error", "always"],
      "quotes": ["warn", "double", { "allowTemplateLiterals": true }],
    },
  },
  {
    ignores: ["node_modules/**", "test/**", "dist/**"],
  },
];
