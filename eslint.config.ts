import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  // Use strongly-recommended instead of essential for better code quality
  pluginVue.configs['flat/strongly-recommended'],
  vueTsConfigs.recommended,
  ...pluginOxlint.configs['flat/recommended'],
  skipFormatting,

  // Custom rules for better code quality
  {
    name: 'app/custom-rules',
    rules: {
      // Vue 3 Composition API best practices
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
      'vue/custom-event-name-casing': 'off', // Allow kebab-case for events (common in Vue)
      'vue/define-macros-order': [
        'error',
        {
          order: ['defineProps', 'defineEmits', 'defineExpose'],
        },
      ],
      'vue/no-unused-refs': 'warn',
      'vue/no-useless-v-bind': 'warn',
      'vue/prefer-true-attribute-shorthand': 'warn',
      'vue/require-prop-comment': 'off',
      'vue/multi-word-component-names': 'off', // Allow single-word component names (common for index.vue)

      // TypeScript
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],

      // General
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'warn',
    },
  },

  // Test files configuration
  {
    name: 'app/test-files',
    files: ['**/__tests__/**/*.{ts,tsx}', '**/*.spec.{ts,tsx}'],
    rules: {
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // Mock handlers configuration
  {
    name: 'app/mock-files',
    files: ['src/mocks/**/*.ts'],
    rules: {
      'no-console': 'off', // Allow console.log in mocks for debugging
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // Type definition files configuration
  {
    name: 'app/type-files',
    files: ['src/types/**/*.ts', 'src/components/**/types.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off', // Allow any in generic type definitions
    },
  },
)
