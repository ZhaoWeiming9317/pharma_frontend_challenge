<template>
  <div class="tab-layout">
    <div class="tab-header">
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane :label="$t('nav.drugManagement')" name="drugs" />
        <el-tab-pane :label="$t('nav.pharmacyManagement')" name="pharmacies" />
        <el-tab-pane :label="$t('nav.prescriptionManagement')" name="prescriptions" />
        <el-tab-pane :label="$t('nav.auditLogs')" name="audit-logs" />
      </el-tabs>
    </div>
    <div class="tab-content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Map route paths to tab names
const pathToTab: Record<string, string> = {
  '/drugs': 'drugs',
  '/pharmacies': 'pharmacies',
  '/prescriptions': 'prescriptions',
  '/audit-logs': 'audit-logs',
}

const tabToPath: Record<string, string> = {
  drugs: '/drugs',
  pharmacies: '/pharmacies',
  prescriptions: '/prescriptions',
  'audit-logs': '/audit-logs',
}

// Initialize active tab based on current route
const activeTab = ref(pathToTab[route.path] || 'drugs')

// Watch route changes to update active tab
watch(
  () => route.path,
  (newPath) => {
    const tab = pathToTab[newPath]
    if (tab) {
      activeTab.value = tab
    }
  }
)

const handleTabChange = (tabName: string) => {
  const path = tabToPath[tabName]
  if (path && path !== route.path) {
    router.push(path)
  }
}
</script>

<style scoped lang="scss">
.tab-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;

  .tab-header {
    background-color: #fff;
    padding: 0 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
    position: sticky;
    top: 0;
    z-index: 100;

    :deep(.el-tabs__header) {
      margin-bottom: 0;
    }

    :deep(.el-tabs__nav-wrap::after) {
      display: none;
    }

    :deep(.el-tabs__item) {
      font-size: 15px;
      font-weight: 500;
      padding: 0 24px;
      height: 56px;
      line-height: 56px;
    }
  }

  .tab-content {
    flex: 1;
    overflow-y: auto;
  }
}
</style>
