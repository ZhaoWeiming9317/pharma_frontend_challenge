<template>
  <div class="pharmacy-management">
    <!-- Header -->
    <el-card class="header-card">
      <div class="header-content">
        <h2>药房管理 / Pharmacy Management</h2>
        <el-tag type="info">共 {{ pharmacyList.pharmacies.value.length }} 家药房</el-tag>
      </div>
    </el-card>

    <!-- Pharmacy List Table -->
    <PharmacyTable
      :pharmacies="pharmacyList.pharmacies.value"
      :loading="pharmacyList.loading.value"
      @view-detail="handleViewDetail"
    />

    <!-- Pharmacy Detail Dialog -->
    <PharmacyDetailDialog
      v-model="detailState.visible.value"
      :pharmacy="detailState.pharmacy.value"
      :loading="detailState.loading.value"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { PharmacyTable, PharmacyDetailDialog } from './components'
import { usePharmacyList, usePharmacyDetail } from './composables'
import type { PharmacyListItem } from '@/types/pharmacy'

// Composables
const pharmacyList = usePharmacyList()
const detailState = usePharmacyDetail()

// Handlers
const handleViewDetail = async (pharmacy: PharmacyListItem) => {
  await detailState.open(pharmacy)
}

// Lifecycle
onMounted(() => {
  pharmacyList.fetchPharmacies()
})
</script>

<style scoped lang="scss">
.pharmacy-management {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;

  .header-card {
    margin-bottom: 20px;

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;

      h2 {
        margin: 0;
        font-size: 24px;
        color: #303133;
      }
    }
  }
}
</style>
