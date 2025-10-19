<template>
  <el-dialog
    v-model="visible"
    :title="`药房详情 - ${pharmacy?.name || ''}`"
    width="800px"
    @close="handleClose"
  >
    <div v-loading="loading" class="detail-content">
      <template v-if="pharmacy">
        <!-- Pharmacy Info -->
        <el-descriptions :column="2" border class="pharmacy-info">
          <el-descriptions-item label="药房ID">
            {{ pharmacy.id }}
          </el-descriptions-item>
          <el-descriptions-item label="药房名称">
            {{ pharmacy.name }}
          </el-descriptions-item>
        </el-descriptions>

        <!-- Allocated Drugs Table -->
        <div class="allocated-drugs">
          <h3>分配药品清单</h3>
          <el-table :data="pharmacy.allocatedDrugs" stripe style="width: 100%">
            <el-table-column prop="drugId" label="药品ID" width="120" />
            <el-table-column prop="drugName" label="药品名称" />
            <el-table-column prop="limit" label="分配限额" width="150">
              <template #default="{ row }">
                <el-tag type="info">{{ row.limit }} 单位</el-tag>
              </template>
            </el-table-column>
          </el-table>

          <el-empty
            v-if="!pharmacy.allocatedDrugs || pharmacy.allocatedDrugs.length === 0"
            description="暂无分配药品"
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
import type { Pharmacy } from '@/types/pharmacy'

interface Props {
  modelValue: boolean
  pharmacy: Pharmacy | null
  loading?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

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
