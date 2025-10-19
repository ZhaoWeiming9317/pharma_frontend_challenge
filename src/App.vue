<script setup lang="ts">
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import { LanguageSwitcher, TabLayout } from '@/components'

const { locale } = useI18n()

// 动态切换 Element Plus 语言
const elementLocale = computed(() => {
  return locale.value === 'zh-CN' ? zhCn : en
})
</script>

<template>
  <ElConfigProvider :locale="elementLocale">
    <div id="app">
      <div class="language-switcher">
        <LanguageSwitcher />
      </div>
      <TabLayout>
        <RouterView />
      </TabLayout>
    </div>
  </ElConfigProvider>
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
