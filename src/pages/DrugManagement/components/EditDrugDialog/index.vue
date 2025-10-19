<template>
  <el-dialog
    v-model="visible"
    :title="$t('drug.editDrug')"
    width="600px"
    @close="handleClose"
  >
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="120px"
      @submit.prevent="handleSubmit"
    >
      <el-form-item :label="$t('drug.drugName')" prop="name">
        <el-input v-model="formData.name" :placeholder="$t('drug.drugName')" />
      </el-form-item>

      <el-form-item :label="$t('drug.manufacturer')" prop="manufacturer">
        <el-input v-model="formData.manufacturer" :placeholder="$t('drug.manufacturer')" />
      </el-form-item>

      <el-form-item :label="$t('drug.batch')" prop="batch">
        <el-input v-model="formData.batch" :placeholder="$t('drug.batch')" />
      </el-form-item>

      <el-form-item :label="$t('drug.expiryDate')" prop="expiry">
        <el-date-picker
          v-model="formData.expiry"
          type="date"
          :placeholder="$t('drug.expiryDate')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item :label="$t('drug.stock')" prop="stock">
        <el-input-number
          v-model="formData.stock"
          :min="0"
          :step="1"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item :label="$t('drug.limit')" prop="limit">
        <el-input-number
          v-model="formData.limit"
          :min="0"
          :step="1"
          style="width: 100%"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">{{ $t('common.cancel') }}</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">
        {{ $t('common.save') }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import type { Drug, UpdateDrugDto } from '@/types/drug'
import { useI18n } from 'vue-i18n'

interface Props {
  modelValue: boolean
  drug: Drug | null
  submitting?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: UpdateDrugDto): void
}

const props = withDefaults(defineProps<Props>(), {
  submitting: false,
})

const emit = defineEmits<Emits>()
const { t } = useI18n()

const formRef = ref<FormInstance>()
const formData = ref<UpdateDrugDto>({
  id: '',
  name: '',
  manufacturer: '',
  batch: '',
  expiry: '',
  stock: 0,
  limit: 0,
})

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const rules: FormRules = {
  name: [
    { required: true, message: t('drug.validation.nameRequired'), trigger: 'blur' },
    { min: 2, max: 100, message: t('drug.validation.nameLength'), trigger: 'blur' },
  ],
  manufacturer: [
    { required: true, message: t('drug.validation.manufacturerRequired'), trigger: 'blur' },
  ],
  batch: [
    { required: true, message: t('drug.validation.batchRequired'), trigger: 'blur' },
  ],
  expiry: [
    { required: true, message: t('drug.validation.expiryRequired'), trigger: 'change' },
  ],
  stock: [
    { required: true, message: t('drug.validation.stockRequired'), trigger: 'blur' },
    { type: 'number', min: 0, message: t('drug.validation.stockMin'), trigger: 'blur' },
  ],
  limit: [
    { required: true, message: t('drug.validation.limitRequired'), trigger: 'blur' },
    { type: 'number', min: 0, message: t('drug.validation.limitMin'), trigger: 'blur' },
  ],
}

// Watch for drug prop changes to populate form
watch(
  () => props.drug,
  (newDrug) => {
    if (newDrug) {
      formData.value = {
        id: newDrug.id,
        name: newDrug.name,
        manufacturer: newDrug.manufacturer,
        batch: newDrug.batch,
        expiry: newDrug.expiry,
        stock: newDrug.stock,
        limit: newDrug.limit,
      }
    }
  },
  { immediate: true },
)

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate((valid) => {
    if (valid) {
      emit('submit', formData.value)
    }
  })
}

const handleClose = () => {
  formRef.value?.resetFields()
  visible.value = false
}
</script>
