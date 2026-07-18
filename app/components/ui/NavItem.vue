<template>
  <component :is="as" ref="itemRef">
    <slot :setActive="setActive" :isActive="isActive" />
  </component>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  as: { type: String, default: 'div' },
  itemKey: { type: String, default: '' },
})

const emit = defineEmits<{ activated: [] }>()

const itemRef = ref<HTMLElement | null>(null)
const navGroup = inject<any>('fluid-nav-group', null)
let activationTimer: number | undefined

const isActive = computed(() => navGroup?.activeItemRef?.value === itemRef.value)

const setActive = () => {
  navGroup?.setActiveItem?.(itemRef.value)
  if (activationTimer) window.clearTimeout(activationTimer)
  const waitTime = navGroup?.duration ?? 350
  activationTimer = window.setTimeout(() => emit('activated'), waitTime)
}

onMounted(() => navGroup?.registerItem?.(itemRef.value, props.itemKey))
onUnmounted(() => {
  navGroup?.unregisterItem?.(itemRef.value, props.itemKey)
  if (activationTimer) window.clearTimeout(activationTimer)
})
</script>
