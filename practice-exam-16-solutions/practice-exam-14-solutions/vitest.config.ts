import { defineConfig } from 'vitest/config';
export default defineConfig({ test: { include: ['q*/**/*.test.{js,ts}'] } });
