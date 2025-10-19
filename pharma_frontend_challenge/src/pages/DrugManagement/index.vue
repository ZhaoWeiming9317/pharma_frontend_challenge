<template>
  <div class="drug-management">
    <!-- Header -->
    <PageHeader :title="$t('drug.title')">
      <template #actions>
        <el-button type="primary" @click="dialogState.open()">
          <el-icon><Plus /></el-icon>
          {{ $t('drug.addDrug') }}
        </el-button>
      </template>
    </PageHeader>

    <!-- Drug List Table -->
    <DrugTable :drugs="drugList.drugs.value" :loading="drugList.loading.value" />

    <!-- Add Drug Dialog -->
    <AddDrugDialog
      v-model="dialogState.visible.value"
      :submitting="dialogState.submitting.value"
      @submit="handleAddDrug"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { PageHeader } from '@/components/common'
import { DrugTable, AddDrugDialog } from './components'
import { useDrugList, useAddDrugDialog } from './composables'
import type { CreateDrugDto } from '@/types/drug'

// Composables (similar to React hooks)
const drugList = useDrugList()
const dialogState = useAddDrugDialog()

// Handlers
const handleAddDrug = async (data: CreateDrugDto) => {
  dialogState.submitting.value = true
  try {
    await drugList.addDrug(data)
    dialogState.close()
  } catch (error) {
    // Error already handled in composable
  } finally {
    dialogState.submitting.value = false
  }
}

// Lifecycle
onMounted(() => {
  drugList.fetchDrugs()
})
</script>

<style scoped lang="scss">
.drug-management {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}
</style>
