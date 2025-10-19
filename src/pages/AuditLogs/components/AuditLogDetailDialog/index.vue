<template>
  <el-dialog
    v-model="visible"
    :title="`审计日志详情 - ${log?.id || ''}`"
    width="900px"
    @close="handleClose"
  >
    <div class="detail-content">
      <template v-if="log">
        <!-- Log Info -->
        <el-descriptions :column="2" border class="log-info">
          <el-descriptions-item label="日志ID">
            {{ log.id }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="log.status === 'SUCCESS' ? 'success' : 'danger'">
              {{ log.status === 'SUCCESS' ? '成功' : '失败' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="处方ID">
            {{ log.prescriptionId }}
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">
            {{ log.createdAt }}
          </el-descriptions-item>
          <el-descriptions-item label="患者ID">
            {{ log.patientId }}
          </el-descriptions-item>
          <el-descriptions-item label="药房ID">
            {{ log.pharmacyId }}
          </el-descriptions-item>
        </el-descriptions>

        <!-- Drugs Requested -->
        <div class="drugs-section">
          <h3>请求的药品</h3>
          <el-table :data="log.drugsRequested" stripe border>
            <el-table-column prop="drugId" label="药品ID" width="150" />
            <el-table-column prop="dosage" label="剂量" width="150">
              <template #default="{ row }">
                {{ row.dosage }} 单位
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!-- Drugs Dispensed -->
        <div class="drugs-section">
          <h3>已配发的药品</h3>
          <el-table :data="log.drugsDispensed" stripe border>
            <el-table-column prop="drugId" label="药品ID" width="150" />
            <el-table-column prop="dosage" label="剂量" width="150">
              <template #default="{ row }">
                {{ row.dosage }} 单位
              </template>
            </el-table-column>
          </el-table>
          <el-empty
            v-if="!log.drugsDispensed || log.drugsDispensed.length === 0"
            description="无配发药品"
          />
        </div>

        <!-- Failure Reasons -->
        <div v-if="log.status === 'FAILED' && log.failureReasons" class="failure-section">
          <h3>失败原因</h3>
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
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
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
