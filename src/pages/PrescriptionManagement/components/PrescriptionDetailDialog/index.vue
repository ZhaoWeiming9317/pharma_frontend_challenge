<template>
  <el-dialog
    v-model="visible"
    :title="`${t('prescription.detail')} - ${prescription?.id || ''}`"
    width="900px"
    @close="handleClose"
  >
    <div v-loading="loading" class="detail-content">
      <template v-if="prescription">
        <!-- Prescription Info -->
        <el-descriptions :column="2" border class="prescription-info">
          <el-descriptions-item :label="t('prescription.prescriptionId')">
            {{ prescription.id }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('prescription.status')">
            <el-tag :type="getStatusType(prescription.status)">
              {{ getStatusText(prescription.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item :label="t('prescription.patientId')">
            {{ prescription.patientId }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('prescription.patientName')">
            {{ prescription.patientName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('prescription.pharmacyId')">
            {{ prescription.pharmacyId }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('prescription.pharmacyName')">
            {{ prescription.pharmacyName || '-' }}
          </el-descriptions-item>
        </el-descriptions>

        <!-- Drugs Detail Table -->
        <div class="drugs-detail">
          <h3>{{ t('prescription.drugList') }}</h3>
          <el-table :data="prescription.drugsDetail || prescription.drugs" stripe border>
            <el-table-column prop="drugId" :label="t('drug.drugId')" width="120" />
            <el-table-column prop="drugName" :label="t('drug.drugName')" width="150">
              <template #default="{ row }">
                {{ row.drugName || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="dosage" :label="t('prescription.dosage')" width="120">
              <template #default="{ row }">
                {{ row.dosage }} {{ t('prescription.unit') }}
              </template>
            </el-table-column>
            <el-table-column :label="t('prescription.validationStatus')" width="150">
              <template #default="{ row }">
                <el-tag v-if="row.isExpired" type="danger">{{ t('drug.expired') }}</el-tag>
                <el-tag v-else-if="row.exceedsAllocation" type="warning">{{ t('prescription.exceedsAllocation') }}</el-tag>
                <el-tag v-else type="success">{{ t('drug.normal') }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="t('prescription.errorMessage')" min-width="200">
              <template #default="{ row }">
                <span v-if="row.errorMessage" class="error-message">
                  {{ row.errorMessage }}
                </span>
                <span v-else class="success-message">{{ t('common.none') }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!-- Fulfill Button -->
        <div v-if="prescription.status === 'PENDING'" class="action-section">
          <el-alert
            :title="t('common.info')"
            type="info"
            :description="t('prescription.fulfillConfirmMessage')"
            :closable="false"
            show-icon
          />
          <el-button
            type="success"
            size="large"
            :loading="fulfilling"
            :disabled="hasErrors"
            @click="handleFulfill"
          >
            <el-icon><Check /></el-icon>
            {{ t('prescription.fulfillPrescription') }}
          </el-button>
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
import { Check } from '@element-plus/icons-vue'
import type { PrescriptionDetail, PrescriptionStatus } from '@/types/prescription'

interface Props {
  modelValue: boolean
  prescription: PrescriptionDetail | null
  loading?: boolean
  fulfilling?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'fulfill', prescription: PrescriptionDetail): void
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  fulfilling: false,
})

const emit = defineEmits<Emits>()
const { t } = useI18n()

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const hasErrors = computed(() => {
  if (!props.prescription?.drugsDetail) return false
  return props.prescription.drugsDetail.some(
    (drug) => drug.isExpired || drug.exceedsAllocation,
  )
})

const getStatusType = (status: PrescriptionStatus) => {
  const typeMap = {
    PENDING: 'warning',
    FULFILLED: 'success',
    FAILED: 'danger',
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status: PrescriptionStatus) => {
  const textMap = {
    PENDING: t('prescription.statusPending'),
    FULFILLED: t('prescription.statusFulfilled'),
    FAILED: t('prescription.statusFailed'),
  }
  return textMap[status] || status
}

const handleFulfill = () => {
  if (props.prescription) {
    emit('fulfill', props.prescription)
  }
}

const handleClose = () => {
  visible.value = false
}
</script>

<style scoped lang="scss">
.detail-content {
  min-height: 300px;

  .prescription-info {
    margin-bottom: 24px;
  }

  .drugs-detail {
    margin-bottom: 24px;

    h3 {
      margin-bottom: 16px;
      font-size: 16px;
      color: #303133;
    }

    .error-message {
      color: #f56c6c;
      font-size: 12px;
    }

    .success-message {
      color: #67c23a;
      font-size: 12px;
    }
  }

  .action-section {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
    padding: 20px;
    background-color: #f5f7fa;
    border-radius: 4px;

    .el-button {
      width: 200px;
    }
  }
}
</style>
