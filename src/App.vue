<script setup lang="ts">
import { RouterView } from 'vue-router'
import { LanguageSwitcher, TabLayout } from '@/components'
</script>

<template>
  <div id="app">
    <div class="language-switcher">
      <LanguageSwitcher />
    </div>
    <TabLayout>
      <RouterView />
    </TabLayout>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#app {
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    sans-serif;
}

.language-switcher {
  position: fixed;
  top: 16px;
  right: 20px;
  z-index: 1001;
}
</style>
