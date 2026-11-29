import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import stylistic from "@stylistic/eslint-plugin";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js, "@stylistic": stylistic },
    extends: ["js/recommended", /** @type {import("eslint").Linter.Config} */ (sonarjs.configs?.recommended), unicorn.configs.recommended],
    languageOptions: { globals: { ...globals.browser, ...globals.greasemonkey } },
    rules: {
      "unicorn/empty-brace-spaces": "off",
      "unicorn/no-this-outside-of-class": "off",
      "unicorn/name-replacements": "off",
      "unicorn/consistent-function-scoping": "off",
      "unicorn/prefer-await": "off",
      "unicorn/prefer-add-event-listener": "off",
      "unicorn/prefer-at": "off",
      "unicorn/no-array-callback-reference": "off",
      "unicorn/single-line-block-comment-style": "off",
      "unicorn/no-array-method-this-argument": "off",
      "unicorn/no-unreadable-object-destructuring": "off",
      "unicorn/consistent-boolean-name": "off",

      "sonarjs/pseudo-random": "off",
      "sonarjs/super-linear-regex": "off",

      "@stylistic/semi": ["warn", "always"],
      "@stylistic/comma-dangle": ["warn", "always-multiline"],
      "@stylistic/quotes": ["warn", "double", { allowTemplateLiterals: "always" }],
      "@stylistic/no-extra-parens": ["warn", "all"],
      "@stylistic/spaced-comment": ["warn", "always"],
      "@stylistic/arrow-spacing": ["warn", { "before": true, "after": true }],

      "no-template-curly-in-string": "warn",
      "prefer-destructuring": ["warn", { object: true, array: false }],
      "prefer-const": ["warn", { destructuring: "all" }],
      "no-unused-vars": ["warn", { varsIgnorePattern: "^_", argsIgnorePattern: "^_" }],

      "eqeqeq": ["error", "always"],
      "no-eval": "error",
      "no-alert": "off",
      // "no-shadow": "off",
      "no-lonely-if": "warn",
      "object-shorthand": ["warn", "always"],
      "no-async-promise-executor": "error",
      "no-return-await": "warn",
      "no-self-compare": "error",
      "no-unmodified-loop-condition": "warn",
      // "no-use-before-define": ["error", { "functions": false }]
    },
  },
]);
