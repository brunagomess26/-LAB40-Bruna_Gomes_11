module.exports = [
  {
    ignores: ['node_modules/**'],
  },
  {
    files: [
      'src/features/feature11.js',
      'test/feature11.test.js',
      'scripts/smoke.js',
      'scripts/format-check.js',
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        console: 'readonly',
        process: 'readonly',
        module: 'readonly',
        require: 'readonly',
        fetch: 'readonly',
        setTimeout: 'readonly',
      },
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
];
