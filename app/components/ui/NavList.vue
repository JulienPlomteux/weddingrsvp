<template>
  <component :is="as" ref="listRef">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { inject, onMounted, onUnmounted, ref } from 'vue'

defineProps({ as: { type: String, default: 'div' } })

const listRef = ref<HTMLElement | null>(null)
const navGroup = inject<any>('fluid-nav-group', null)

onMounted(() => navGroup?.setListRef?.(listRef.value))
onUnmounted(() => navGroup?.setListRef?.(null))
</script>
