import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Tests resolve "@/..." the way tsconfig does, so any module can be tested as it is.
export default defineConfig({
  resolve: { alias: { 'server-only': fileURLToPath(new URL('./src/__tests__/server-only.ts', import.meta.url)), '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
