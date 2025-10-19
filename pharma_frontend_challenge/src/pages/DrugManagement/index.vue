<template>
  <div class="drug-management">
    <!-- Header -->
    <el-card class="header-card">
      <div class="header-content">
        <h2>药品管理 / Drug Management</h2>
        <el-button type="primary" @click="dialogState.open()">
          <el-icon><Plus /></el-icon>
          添加药品
        </el-button>
      </div>
    </el-card>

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
