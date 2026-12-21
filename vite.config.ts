// Vite+ runs the tests, linting, formatting and type checks.
// Next.js still handles `dev` and `build`; see next.config.ts.
import { defineConfig } from 'vite-plus';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      // Next.js handles this import itself, so it doesn't exist outside of it.
      'server-only': 'next/dist/compiled/server-only/empty.js',
    },
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'jsdom',
    restoreMocks: true,
    unstubGlobals: true,
  },
  fmt: {
    singleQuote: true,
    trailingComma: 'es5',
    printWidth: 80,
    // AGENTS.md is written by Next.js. The resume relies on trailing spaces.
    ignorePatterns: ['AGENTS.md', 'content/**'],
  },
  lint: {
    plugins: [
      'eslint',
      'typescript',
      'unicorn',
      'oxc',
      'import',
      'react',
      'jsx-a11y',
      'nextjs',
      'vitest',
    ],
    options: { typeAware: true, typeCheck: true },
    categories: { correctness: 'error' },
    // Rules from eslint-config-next that Oxlint leaves off by default.
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      'no-array-constructor': 'error',
      'react/display-name': 'error',
      'react/jsx-no-comment-textnodes': 'error',
      'react/no-unescaped-entities': 'error',
      'react/rules-of-hooks': 'error',
      'react/unsupported-syntax': 'warn',
      'typescript/ban-ts-comment': 'error',
      'typescript/no-deprecated': 'error',
      'typescript/no-empty-object-type': 'error',
      'typescript/no-explicit-any': 'error',
      'typescript/no-namespace': 'error',
      'typescript/no-require-imports': 'error',
      'typescript/no-unnecessary-type-constraint': 'error',
      'typescript/no-unsafe-function-type': 'error',
    },
  },
});
