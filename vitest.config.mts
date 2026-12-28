import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Tests resolve "@/..." the way tsconfig does, so any module can be tested as it is.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
