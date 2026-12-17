<script setup lang="ts">
import { AppHeader } from '@/widgets/header'
import { ToastHost } from '@/shared/ui'
</script>

<template>
  <div class="app">
    <AppHeader />
    <main class="app__main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <KeepAlive include="CatalogPage">
            <component :is="Component" />
          </KeepAlive>
        </Transition>
      </RouterView>
    </main>
    <ToastHost />
  </div>
</template>
