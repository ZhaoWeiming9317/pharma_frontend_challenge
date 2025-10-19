<template>
  <el-dropdown @command="handleCommand" trigger="click">
    <el-button :icon="Operation" circle />
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="zh-CN" :disabled="currentLocale === 'zh-CN'">
          <span :class="{ 'font-bold': currentLocale === 'zh-CN' }">简体中文</span>
        </el-dropdown-item>
        <el-dropdown-item command="en-US" :disabled="currentLocale === 'en-US'">
          <span :class="{ 'font-bold': currentLocale === 'en-US' }">English</span>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Operation } from '@element-plus/icons-vue'

const { locale } = useI18n()

const currentLocale = computed(() => locale.value)

const handleCommand = (command: string) => {
  locale.value = command
  localStorage.setItem('locale', command)
  // 刷新页面以应用新语言（可选）
  // location.reload()
}
</script>

<style scoped>
.font-bold {
  font-weight: 600;
}
</style>
