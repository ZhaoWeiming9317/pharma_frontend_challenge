<template>
  <el-dialog
    v-model="visible"
    :title="`${t('audit.logDetail')} - ${log?.id || ''}`"
    width="900px"
    @close="handleClose"
  >
    <div class="detail-content">
      <template v-if="log">
        <!-- Log Info -->
        <el-descriptions :column="2" border class="log-info">
          <el-descriptions-item :label="t('audit.logId')">
            {{ log.id }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('audit.status')">
            <el-tag :type="log.status === 'SUCCESS' ? 'success' : 'danger'">
              {{ log.status === 'SUCCESS' ? t('audit.statusSuccess') : t('audit.statusFailed') }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item :label="t('audit.prescriptionId')">
            {{ log.prescriptionId }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('audit.createdAt')">
            {{ log.createdAt }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('audit.patientId')">
            {{ log.patientId }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('audit.pharmacyId')">
            {{ log.pharmacyId }}
          </el-descriptions-item>
        </el-descriptions>

        <!-- Drugs Requested -->
        <div class="drugs-section">
          <h3>{{ t('audit.drugsRequested') }}</h3>
          <el-table :data="log.drugsRequested" stripe border>
            <el-table-column prop="drugId" :label="t('drug.drugId')" width="150" />
            <el-table-column prop="dosage" :label="t('prescription.dosage')" width="150">
              <template #default="{ row }">
                {{ row.dosage }} {{ t('prescription.unit') }}
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!-- Drugs Dispensed -->
        <div class="drugs-section">
          <h3>{{ t('audit.drugsDispensed') }}</h3>
          <el-table :data="log.drugsDispensed" stripe border>
            <el-table-column prop="drugId" :label="t('drug.drugId')" width="150" />
            <el-table-column prop="dosage" :label="t('prescription.dosage')" width="150">
              <template #default="{ row }">
                {{ row.dosage }} {{ t('prescription.unit') }}
              </template>
            </el-table-column>
          </el-table>
          <el-empty
            v-if="!log.drugsDispensed || log.drugsDispensed.length === 0"
            :description="t('audit.noDrugsDispensed')"
          />
        </div>

        <!-- Failure Reasons -->
        <div v-if="log.status === 'FAILED' && log.failureReasons" class="failure-section">
          <h3>{{ t('audit.failureReasons') }}</h3>
          <el-alert
            v-for="(reason, index) in log.failureReasons"
            :key="index"
            :title="reason"
            type="error"
            :closable="false"
            show-icon
            style="margin-bottom: 8px"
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
import type { AuditLog } from '@/types/audit'

interface Props {
  modelValue: boolean
  log: AuditLog | null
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
  .log-info {
    margin-bottom: 24px;
  }

  .drugs-section {
    margin-bottom: 24px;

    h3 {
      margin-bottom: 16px;
      font-size: 16px;
      color: #303133;
    }

    :deep(.el-table) {
      font-size: 14px;
    }
  }

  .failure-section {
    h3 {
      margin-bottom: 16px;
      font-size: 16px;
      color: #303133;
    }
  }
}
</style>
