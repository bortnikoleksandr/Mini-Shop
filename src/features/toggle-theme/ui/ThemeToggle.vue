<script setup lang="ts">
import { BaseButton } from '@/shared/ui'
import { useThemeStore } from '../model/themeStore'

const store = useThemeStore()
</script>

<template>
  <BaseButton variant="ghost" aria-label="Змінити тему" @click="store.toggle()">
    {{ store.theme === 'dark' ? 'Світла' : 'Темна' }}
  </BaseButton>
</template>
