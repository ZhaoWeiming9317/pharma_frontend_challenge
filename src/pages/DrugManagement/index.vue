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
    <DrugTable
      :drugs="drugList.drugs.value"
      :loading="drugList.loading.value"
      :show-pagination="true"
      :current-page="drugList.currentPage.value"
      :page-size="drugList.pageSize.value"
      :total="drugList.total.value"
      @edit="handleEdit"
      @delete="handleDelete"
      @page-change="drugList.handlePageChange"
      @size-change="drugList.handleSizeChange"
    />

    <!-- Add Drug Dialog -->
    <AddDrugDialog
      v-model="dialogState.visible.value"
      :submitting="dialogState.submitting.value"
      @submit="handleAddDrug"
    />

    <!-- Edit Drug Dialog -->
    <EditDrugDialog
      v-model="editDialogState.visible.value"
      :drug="editDialogState.drug.value"
      :submitting="editDialogState.submitting.value"
      @submit="handleUpdateDrug"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { PageHeader } from '@/components'
import {
  DrugTable,
  AddDrugDialog,
  EditDrugDialog,
  useAddDrugDialog,
  useEditDrugDialog,
} from './components'
import { useDrugList } from './useDrugList'
import type { CreateDrugDto, UpdateDrugDto, Drug } from '@/types/drug'

// Composables (page-level data management)
const drugList = useDrugList()
const dialogState = useAddDrugDialog()
const editDialogState = useEditDrugDialog()

// Handlers
const handleAddDrug = async (data: CreateDrugDto) => {
  dialogState.submitting.value = true
  try {
    await drugList.addDrug(data)
    dialogState.close()
  } finally {
    dialogState.submitting.value = false
  }
}

const handleEdit = (drug: Drug) => {
  editDialogState.open(drug)
}

const handleUpdateDrug = async (data: UpdateDrugDto) => {
  editDialogState.submitting.value = true
  try {
    await drugList.updateDrug(data)
    editDialogState.close()
  } finally {
    editDialogState.submitting.value = false
  }
}

const handleDelete = async (drug: Drug) => {
  await drugList.deleteDrug(drug.id)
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
