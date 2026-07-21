export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'p0',
        'p1',
        'p2',
        'p3',
        'p4',
        'p5',
        'utils',
        'types',
        'test',
        'bench',
        'docs',
        'chore',
      ],
    ],
  },
};
