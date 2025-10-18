<template>
  <el-form
    ref="formRef"
    :model="modelValue"
    :rules="rules"
    :label-width="labelWidth"
    :label-position="labelPosition"
    :inline="inline"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <slot />

    <el-form-item v-if="showActions" class="base-form__actions">
      <el-button
        v-if="showSubmit"
        type="primary"
        :loading="submitLoading"
        @click="handleSubmit"
      >
        {{ submitText }}
      </el-button>
      <el-button v-if="showReset" @click="handleReset">
        {{ resetText }}
      </el-button>
      <el-button v-if="showCancel" @click="handleCancel">
        {{ cancelText }}
      </el-button>
      <slot name="actions" />
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { useBaseForm } from './useBaseForm'
import type { BaseFormProps, BaseFormEmits } from './types'
import { baseFormDefaultProps } from './types'

const props = withDefaults(defineProps<BaseFormProps>(), baseFormDefaultProps)

const emit = defineEmits<BaseFormEmits>()

const { formRef, handleSubmit, handleReset, handleCancel, expose } = useBaseForm(props, emit)

defineExpose(expose)
</script>

<style scoped lang="scss">
@import './styles.scss';
</style>
