import { rules as phpdocRules } from "./eslint-rules/phpdoc-validator.js";

export default [
  {
    files: ["*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      // Regras padrão recomendadas manualmente
      "no-unused-vars": ["warn", { args: "after-used", ignoreRestSiblings: true }],
      "no-console": "off",
      semi: ["error", "always"],
      quotes: ["error", "double", { avoidEscape: true }],
      indent: ["error", 2, { SwitchCase: 1 }],
      "comma-dangle": ["error", "always-multiline"],
      "block-spacing": ["error", "always"],
      "brace-style": ["error", "1tbs", { allowSingleLine: true }],
      "keyword-spacing": ["error", { before: true, after: true }],
      "space-before-function-paren": ["error", "always"],
      "spaced-comment": ["error", "always", { exceptions: ["*"] }],

      // Regra customizada PHPDoc
      "phpdoc-rules/phpdoc-validator": "error",
    },
    plugins: {
      "phpdoc-rules": { rules: phpdocRules },
    },
  },

  {
    files: ["test/**/*.js", "**/*.test.js"],
    rules: {
      "no-unused-expressions": "off",
    },
  },
];
