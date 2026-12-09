// ESLint flat config (WP-011; QG-02, QG-04, QG-05, QG-07). Run with `--max-warnings 0` (D-607): every rule is an error.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// QG-05: production client code logs only through the allowlisted error-kind logger (created by WP-071).
const LOGGER_FILES = ['src/platform/logger.ts'];

// No raw HTML APIs (ADR-021, TH-033): untrusted text never reaches the DOM as markup.
const RAW_HTML = [
  {
    selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
    message: 'Raw HTML is not allowed; render text through React.',
  },
  {
    selector: 'AssignmentExpression > MemberExpression.left[property.name=/^(innerHTML|outerHTML)$/]',
    message: 'Raw HTML is not allowed; set textContent or render through React.',
  },
  {
    selector: 'CallExpression[callee.property.name=/^(insertAdjacentHTML|createContextualFragment|write|writeln)$/]',
    message: 'Raw HTML APIs (insertAdjacentHTML, createContextualFragment, document.write) are not allowed.',
  },
  {
    selector: "CallExpression[callee.property.name='parseFromString']",
    message: 'DOMParser.parseFromString is a raw HTML API and is not allowed.',
  },
];

// QG-07: visible text goes through t(); no text literal inside JSX.
const JSX_TEXT = [
  { selector: 'JSXText[value=/\\S/]', message: 'Visible text goes through t() (QG-07); no JSX text literals.' },
  {
    selector: 'JSXExpressionContainer > Literal[value=/\\S/]',
    message: 'Visible text goes through t() (QG-07); no string literals inside JSX.',
  },
  {
    selector: 'JSXExpressionContainer > TemplateLiteral',
    message: 'Visible text goes through t() (QG-07); no template literals inside JSX.',
  },
];

// Find-it tests locate elements by role and visible text only (docs/flow-05/ui-tests.md §2).
const FIND_IT_QUERIES = [
  {
    selector:
      'CallExpression[callee.property.name=/^(querySelector|querySelectorAll|getElementById|getElementsByClassName|getElementsByTagName)$/]',
    message: 'Find-it tests query by role and visible text, never by selector (ui-tests.md §2).',
  },
];

export default defineConfig(
  { ignores: ['dist/', 'node_modules/', '.pnpm-store/', 'coverage/', 'reports/', 'docs/', 'goals/'] },
  js.configs.recommended,
  tseslint.configs.strict,
  {
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-ignore': true, 'ts-nocheck': true, 'ts-expect-error': 'allow-with-description' },
      ],
      'no-console': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'no-restricted-syntax': ['error', ...RAW_HTML, ...JSX_TEXT],
    },
  },
  { files: LOGGER_FILES, rules: { 'no-console': 'off' } },
  {
    files: ['tests/**/*.{ts,tsx,mjs}'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    rules: { 'no-restricted-syntax': ['error', ...RAW_HTML] },
  },
  {
    files: ['tests/find-it/**/*.{ts,tsx}'],
    rules: { 'no-restricted-syntax': ['error', ...RAW_HTML, ...FIND_IT_QUERIES] },
  },
  {
    // Repository tools print their results; they never ship to the client.
    files: ['scripts/**/*.{js,mjs}', '*.config.{js,ts}', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': 'off' },
  },
);
