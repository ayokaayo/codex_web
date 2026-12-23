import js from '@eslint/js'
import globals from 'globals'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  { files: ['**/*.mjs', 'eslint.config.js'], extends: [js.configs.recommended], languageOptions: { globals: globals.node } },
  { files: ['public/js/*.js'], extends: [js.configs.recommended], languageOptions: { globals: globals.browser, sourceType: 'script' } },
])
