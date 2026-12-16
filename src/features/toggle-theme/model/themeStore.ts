import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

export type Theme = 'light' | 'dark'

function getStartTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = defineStore(
  'theme',
  () => {
    const theme = ref<Theme>(getStartTheme())

    function toggle() {
      theme.value = theme.value === 'dark' ? 'light' : 'dark'
    }

    watch(
      theme,
      (value) => {
        document.documentElement.dataset.theme = value
      },
      { immediate: true }
    )

    return { theme, toggle }
  },
  { persist: true }
)
