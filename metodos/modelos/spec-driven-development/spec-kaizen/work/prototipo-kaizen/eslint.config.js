import { architectureRule } from './scripts/architecture-rules.js';
export default [
  { ignores: ['dist/**', 'node_modules/**', '.npm-cache/**'] },
  {
    files: ['**/*.js', '**/*.mjs'],
    plugins: { architecture: { rules: { boundaries: architectureRule } } },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: Object.fromEntries(
        [
          'console',
          'process',
          'window',
          'document',
          'location',
          'history',
          'localStorage',
          'URL',
          'Image',
          'Event',
          'performance',
          'FormData',
          'CSS',
          'matchMedia',
          'innerWidth',
          'innerHeight',
          'setTimeout',
          'clearTimeout',
          'structuredClone',
        ].map((name) => [name, 'readonly']),
      ),
    },
    rules: {
      'no-undef': 'error',
      'architecture/boundaries': 'error',
      'no-unreachable': 'error',
      'no-duplicate-imports': 'error',
    },
  },
];
