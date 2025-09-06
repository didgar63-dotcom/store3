// ESLint 9 Flat Config for Next.js 15.5
import next from 'eslint-config-next';
import js from '@eslint/js';
export default [
  ...next,
  js.configs.recommended,
  {
    ignores: ['.next/**', 'node_modules/**', 'public/**'],
  },
];
