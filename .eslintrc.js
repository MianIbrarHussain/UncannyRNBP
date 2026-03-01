module.exports = {
  root: true,
  extends: ['@react-native', 'prettier'],
  overrides: [
    {
      files: ['src/**/*.ts', 'src/**/*.tsx'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['../../*', '../../../*', '../../../../*'],
                message:
                  'Use absolute aliases (@app, @features, @components, etc.) instead of deep relative imports.',
              },
            ],
          },
        ],
      },
    },
  ],
  rules: {
    'react-native/no-inline-styles': 'warn',
  },
  ignorePatterns: [
    'node_modules',
    'android',
    'ios',
    'babel.config.js',
    'metro.config.js',
    '*.config.js',
  ],
};
