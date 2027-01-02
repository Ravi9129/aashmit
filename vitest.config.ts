import { defineConfig } from 'vitest/config';

/** Few test files at once, and enough time, so a busy computer does not fail a correct test. */
export default defineConfig({
  test: { maxWorkers: 4, testTimeout: 15_000 },
});
