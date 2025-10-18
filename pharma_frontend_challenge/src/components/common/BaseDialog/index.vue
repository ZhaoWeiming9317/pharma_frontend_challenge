<template>
  <el-dialog
    v-model="dialogVisible"
    :title="title"
    :width="width"
    :fullscreen="fullscreen"
    :top="top"
    :modal="modal"
    :lock-scroll="lockScroll"
    :close-on-click-modal="closeOnClickModal"
    :close-on-press-escape="closeOnPressEscape"
    :show-close="showClose"
    :before-close="handleBeforeClose"
    :destroy-on-close="destroyOnClose"
    v-bind="$attrs"
  >
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>

    <div class="base-dialog__content">
      <slot />
    </div>

    <template v-if="showFooter" #footer>
      <slot name="footer">
        <div class="base-dialog__footer">
          <el-button @click="handleCancel">
            {{ cancelText }}
          </el-button>
          <el-button type="primary" :loading="confirmLoading" @click="handleConfirm">
            {{ confirmText }}
          </el-button>
        </div>
      </slot>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { useBaseDialog } from './useBaseDialog'
import type { BaseDialogProps, BaseDialogEmits } from './types'
import { baseDialogDefaultProps } from './types'

const props = withDefaults(defineProps<BaseDialogProps>(), baseDialogDefaultProps)

const emit = defineEmits<BaseDialogEmits>()

const { dialogVisible, handleConfirm, handleCancel, handleBeforeClose, expose } = useBaseDialog(
  props,
  emit,
)

defineExpose(expose)
</script>

<style scoped lang="scss">
@import './styles.scss';
</style>
