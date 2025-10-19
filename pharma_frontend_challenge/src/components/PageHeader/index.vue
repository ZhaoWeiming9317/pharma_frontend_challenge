<template>
  <el-card v-if="showCard" class="page-header" :shadow="cardShadow">
    <div class="page-header__content" :class="`page-header__content--${align}`">
      <div class="page-header__title">
        <h2>{{ title }}</h2>
        <p v-if="subtitle" class="page-header__subtitle">{{ subtitle }}</p>
      </div>
      <div v-if="$slots.actions" class="page-header__actions">
        <slot name="actions" />
      </div>
      <div v-else-if="$slots.default" class="page-header__actions">
        <slot />
      </div>
    </div>
  </el-card>

  <div v-else class="page-header">
    <div class="page-header__content" :class="`page-header__content--${align}`">
      <div class="page-header__title">
        <h2>{{ title }}</h2>
        <p v-if="subtitle" class="page-header__subtitle">{{ subtitle }}</p>
      </div>
      <div v-if="$slots.actions" class="page-header__actions">
        <slot name="actions" />
      </div>
      <div v-else-if="$slots.default" class="page-header__actions">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PageHeaderProps } from './types'

withDefaults(defineProps<PageHeaderProps>(), {
  showCard: true,
  cardShadow: 'never',
  align: 'space-between',
})
</script>

<style scoped lang="scss">
@import './styles.scss';
</style>
