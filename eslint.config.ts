import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', 'node_modules']),

  {
    files: ['**/*.{js,jsx,ts,tsx}'],

    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,

      // React rules adapted for TypeScript.
      eslintReact.configs['recommended-typescript'],

      // React Hooks rules.
      reactHooks.configs.flat.recommended,

      // Disable rules duplicated by @eslint-react.
      eslintReact.configs['disable-conflict-eslint-plugin-react-hooks'],

      // Rules for React Fast Refresh.
      reactRefresh.configs.vite,

      // Must be last: disables formatting rules that conflict with Prettier.
      eslintConfigPrettier,
    ],

    languageOptions: {
      globals: globals.browser,
    },
  },
]);
