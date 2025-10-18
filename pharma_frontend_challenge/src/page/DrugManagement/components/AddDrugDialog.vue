<template>
  <el-dialog
    v-model="visible"
    title="添加新药品"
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
      <el-form-item label="药品名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入药品名称" clearable />
      </el-form-item>

      <el-form-item label="制造商" prop="manufacturer">
        <el-input v-model="form.manufacturer" placeholder="请输入制造商" clearable />
      </el-form-item>

      <el-form-item label="批次号" prop="batch">
        <el-input v-model="form.batch" placeholder="请输入批次号" clearable />
      </el-form-item>

      <el-form-item label="过期日期" prop="expiry">
        <el-date-picker
          v-model="form.expiry"
          type="date"
          placeholder="选择过期日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="库存数量" prop="stock">
        <el-input-number v-model="form.stock" :min="0" :step="1" style="width: 100%" />
      </el-form-item>

      <el-form-item label="每药房限额" prop="limit">
        <el-input-number v-model="form.limit" :min="1" :step="1" style="width: 100%" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">
        确认添加
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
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
    { required: true, message: '请输入药品名称', trigger: 'blur' },
    { min: 2, max: 100, message: '长度在 2 到 100 个字符', trigger: 'blur' },
  ],
  manufacturer: [
    { required: true, message: '请输入制造商', trigger: 'blur' },
    { min: 2, max: 100, message: '长度在 2 到 100 个字符', trigger: 'blur' },
  ],
  batch: [
    { required: true, message: '请输入批次号', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' },
  ],
  expiry: [
    { required: true, message: '请选择过期日期', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (value && new Date(value) <= new Date()) {
          callback(new Error('过期日期必须晚于今天'))
        } else {
          callback()
        }
      },
      trigger: 'change',
    },
  ],
  stock: [
    { required: true, message: '请输入库存数量', trigger: 'blur' },
    { type: 'number', min: 0, message: '库存数量不能为负数', trigger: 'blur' },
  ],
  limit: [
    { required: true, message: '请输入每药房限额', trigger: 'blur' },
    { type: 'number', min: 1, message: '限额必须大于0', trigger: 'blur' },
  ],
}

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请检查表单填写是否正确')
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
