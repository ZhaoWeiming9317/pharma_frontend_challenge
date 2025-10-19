<template>
  <el-dialog
    v-model="visible"
    :title="`${t('pharmacy.detail')} - ${pharmacy?.name || ''}`"
    width="800px"
    @close="handleClose"
  >
    <div v-loading="loading" class="detail-content">
      <template v-if="pharmacy">
        <!-- Pharmacy Info -->
        <el-descriptions :column="2" border class="pharmacy-info">
          <el-descriptions-item :label="t('pharmacy.pharmacyId')">
            {{ pharmacy.id }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('pharmacy.pharmacyName')">
            {{ pharmacy.name }}
          </el-descriptions-item>
        </el-descriptions>

        <!-- Allocated Drugs Table -->
        <div class="allocated-drugs">
          <h3>{{ t('pharmacy.allocatedDrugs') }}</h3>
          <el-table :data="pharmacy.allocatedDrugs" stripe style="width: 100%">
            <el-table-column prop="drugId" :label="t('drug.drugId')" width="120" />
            <el-table-column prop="drugName" :label="t('drug.drugName')" />
            <el-table-column prop="limit" :label="t('pharmacy.allocationLimit')" width="150">
              <template #default="{ row }">
                <el-tag type="info">{{ row.limit }} {{ t('prescription.unit') }}</el-tag>
              </template>
            </el-table-column>
          </el-table>

          <el-empty
            v-if="!pharmacy.allocatedDrugs || pharmacy.allocatedDrugs.length === 0"
            :description="t('pharmacy.noAllocatedDrugs')"
          />
        </div>
      </template>
    </div>

    <template #footer>
      <el-button @click="handleClose">{{ t('common.close') }}</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Pharmacy } from '@/types/pharmacy'

interface Props {
  modelValue: boolean
  pharmacy: Pharmacy | null
  loading?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
const { t } = useI18n()

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const handleClose = () => {
  visible.value = false
}
</script>

<style scoped lang="scss">
.detail-content {
  min-height: 200px;

  .pharmacy-info {
    margin-bottom: 24px;
  }

  .allocated-drugs {
    h3 {
      margin-bottom: 16px;
      font-size: 16px;
      color: #303133;
    }

    :deep(.el-table) {
      font-size: 14px;
    }
  }
}
</style>
