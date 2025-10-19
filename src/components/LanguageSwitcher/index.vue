<template>
  <el-button @click="toggleLanguage" class="language-btn">
    <el-icon><Promotion /></el-icon>
    <span class="language-text">{{ currentLanguageText }}</span>
  </el-button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Promotion } from '@element-plus/icons-vue'

const { locale } = useI18n()

const currentLanguageText = computed(() => {
  return locale.value === 'zh-CN' ? '中文' : 'EN'
})

const toggleLanguage = () => {
  const newLocale = locale.value === 'zh-CN' ? 'en-US' : 'zh-CN'
  locale.value = newLocale
  localStorage.setItem('locale', newLocale)
}
</script>

<style scoped>
.language-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  transition: all 0.3s;
}

.language-btn:hover {
  transform: scale(1.05);
}

.language-text {
  min-width: 28px;
  text-align: center;
}
</style>
