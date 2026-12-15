import js from '@eslint/js'
import globals from 'globals'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'

const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']

function createLayerRule(layer) {
  const index = layers.indexOf(layer)
  const higherLayers = layers.slice(0, index)
  const patterns = []
  for (const higher of higherLayers) {
    patterns.push(`@/${higher}`)
    patterns.push(`@/${higher}/**`)
  }
  patterns.push(`@/${layer}`)
  patterns.push(`@/${layer}/**`)
  return {
    files: [`src/${layer}/**/*.{ts,vue}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: patterns,
              message: 'Імпорт заборонений правилами FSD: вищі шари і сусідні слайси недоступні'
            },
            {
              group: ['@/*/*/**'],
              message: 'Імпортуйте тільки через публічний API слайсу'
            }
          ]
        }
      ]
    }
  }
}

export default defineConfig([
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  pluginVue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: { parser: tseslint.parser }
    }
  },
  {
    files: ['**/*.{ts,vue,js}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'vue/multi-word-component-names': 'off',
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-literal']
    }
  },
  {
    files: ['src/shared/lib/persistPlugin.ts'],
    rules: { '@typescript-eslint/no-unused-vars': 'off' }
  },
  ...layers.map(createLayerRule)
])
