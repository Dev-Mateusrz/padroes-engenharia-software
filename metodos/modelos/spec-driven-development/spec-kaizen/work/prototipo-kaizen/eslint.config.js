export default [
  { ignores: ['dist/**', 'node_modules/**', '.npm-cache/**'] },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: Object.fromEntries(
        [
          'window',
          'document',
          'location',
          'history',
          'localStorage',
          'URL',
          'Image',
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
      'no-unreachable': 'error',
      'no-duplicate-imports': 'error',
    },
  },
];
