<template>
  <div class="pharmacy-management">
    <!-- Header -->
    <PageHeader :title="$t('pharmacy.title')">
      <template #actions>
        <el-tag type="info">
          {{ $t('pharmacy.totalPharmacies', { count: pharmacyList.pharmacies.value.length }) }}
        </el-tag>
      </template>
    </PageHeader>

    <!-- Pharmacy List Table -->
    <PharmacyTable
      :pharmacies="pharmacyList.pharmacies.value"
      :loading="pharmacyList.loading.value"
      :show-pagination="true"
      :current-page="pharmacyList.currentPage.value"
      :page-size="pharmacyList.pageSize.value"
      :total="pharmacyList.total.value"
      @view-detail="handleViewDetail"
      @page-change="pharmacyList.handlePageChange"
      @size-change="pharmacyList.handleSizeChange"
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
import { PageHeader } from '@/components'
import { PharmacyTable, PharmacyDetailDialog, usePharmacyDetail } from './components'
import { usePharmacyList } from './usePharmacyList'
import type { PharmacyListItem } from '@/types/pharmacy'

// Composables (page-level data management)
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
}
</style>
