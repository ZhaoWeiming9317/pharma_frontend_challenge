<template>
  <el-dialog
    v-model="visible"
    :title="t('drug.addDrug')"
    width="600px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      label-position="left"
    >
      <el-form-item :label="t('drug.drugName')" prop="name">
        <el-input v-model="form.name" :placeholder="t('drug.drugName')" clearable />
      </el-form-item>

      <el-form-item :label="t('drug.manufacturer')" prop="manufacturer">
        <el-input v-model="form.manufacturer" :placeholder="t('drug.manufacturer')" clearable />
      </el-form-item>

      <el-form-item :label="t('drug.batch')" prop="batch">
        <el-input v-model="form.batch" :placeholder="t('drug.batch')" clearable />
      </el-form-item>

      <el-form-item :label="t('drug.expiryDate')" prop="expiry">
        <el-date-picker
          v-model="form.expiry"
          type="date"
          :placeholder="t('drug.expiryDate')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item :label="t('drug.form.stock')" prop="stock">
        <el-input-number v-model="form.stock" :min="0" :step="1" style="width: 100%" />
      </el-form-item>

      <el-form-item :label="t('drug.form.limit')" prop="limit">
        <el-input-number v-model="form.limit" :min="1" :step="1" style="width: 100%" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">{{ t('common.cancel') }}</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">
        {{ t('common.submit') }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import type { CreateDrugDto } from '@/types/drug'

interface Props {
  modelValue: boolean
  submitting?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: CreateDrugDto): void
}

const props = withDefaults(defineProps<Props>(), {
  submitting: false,
})

const emit = defineEmits<Emits>()
const { t } = useI18n()

const formRef = ref<FormInstance>()

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const form = ref<CreateDrugDto>({
  name: '',
  manufacturer: '',
  batch: '',
  expiry: '',
  stock: 0,
  limit: 100,
})

const rules: FormRules = {
  name: [
    { required: true, message: t('drug.validation.nameRequired'), trigger: 'blur' },
    { min: 2, max: 100, message: t('drug.validation.nameLength'), trigger: 'blur' },
  ],
  manufacturer: [
    { required: true, message: t('drug.validation.manufacturerRequired'), trigger: 'blur' },
    { min: 2, max: 100, message: t('drug.validation.manufacturerLength'), trigger: 'blur' },
  ],
  batch: [
    { required: true, message: t('drug.validation.batchRequired'), trigger: 'blur' },
    { min: 2, max: 50, message: t('drug.validation.batchLength'), trigger: 'blur' },
  ],
  expiry: [
    { required: true, message: t('drug.validation.expiryRequired'), trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (value && new Date(value) <= new Date()) {
          callback(new Error(t('drug.validation.expiryInvalid')))
        } else {
          callback()
        }
      },
      trigger: 'change',
    },
  ],
  stock: [
    { required: true, message: t('drug.validation.stockRequired'), trigger: 'blur' },
    { type: 'number', min: 0, message: t('drug.validation.stockMin'), trigger: 'blur' },
  ],
  limit: [
    { required: true, message: t('drug.validation.limitRequired'), trigger: 'blur' },
    { type: 'number', min: 1, message: t('drug.validation.limitMin'), trigger: 'blur' },
  ],
}

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate((valid) => {
    if (!valid) {
      ElMessage.warning(t('drug.messages.checkForm'))
      return
    }
    emit('submit', { ...form.value })
  })
}

const handleClose = () => {
  formRef.value?.resetFields()
  form.value = {
    name: '',
    manufacturer: '',
    batch: '',
    expiry: '',
    stock: 0,
    limit: 100,
  }
  visible.value = false
}

// Reset form when dialog opens
watch(visible, (newVal) => {
  if (!newVal) {
    formRef.value?.resetFields()
  }
})
</script>
