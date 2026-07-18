<template>
  <component :is="as" ref="groupRef">
    <slot
      :ready="ready"
      :size="size"
      :position="position"
      :duration="durationVar"
    />
  </component>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, provide, ref, watch } from 'vue'

const props = defineProps({
  as: { type: String, default: 'div' },
  duration: { type: Number, default: 350 },
  fluid: { type: Boolean, default: false },
  activeKey: { type: String, default: '' },
})

const groupRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const activeItemRef = ref<HTMLElement | null>(null)
const itemRefs = ref<HTMLElement[]>([])
const itemRegistry = ref(new Map<string, HTMLElement>())
const ready = ref(false)
const size = ref('0px')
const position = ref('0px')

const durationVar = computed(() => `${props.duration}ms`)

const updateIndicator = () => {
  if (!props.fluid) {
    ready.value = false
    return
  }
  const anchor = activeItemRef.value
  const base = listRef.value || groupRef.value
  if (!anchor || !base) {
    ready.value = false
    return
  }
  const a = anchor.getBoundingClientRect()
  const b = base.getBoundingClientRect()
  size.value = `${a.width}px`
  position.value = `${a.left - b.left}px`
  ready.value = true
}

const registerItem = (el: HTMLElement, key?: string) => {
  if (!el || itemRefs.value.includes(el)) return
  itemRefs.value.push(el)
  if (key) itemRegistry.value.set(key, el)
  if (!activeItemRef.value) activeItemRef.value = el
  updateIndicator()
}

const unregisterItem = (el: HTMLElement, key?: string) => {
  itemRefs.value = itemRefs.value.filter(item => item !== el)
  if (key) itemRegistry.value.delete(key)
  if (activeItemRef.value === el) {
    activeItemRef.value = itemRefs.value[0] || null
  }
  updateIndicator()
}

const setListRef = (el: HTMLElement | null) => {
  listRef.value = el
  updateIndicator()
}

const setActiveItem = (el: HTMLElement | null) => {
  if (!el) return
  activeItemRef.value = el
  updateIndicator()
}

const setActiveByKey = (key: string) => {
  if (!key) return
  const match = itemRegistry.value.get(key)
  if (!match) return
  activeItemRef.value = match
  updateIndicator()
}

let resizeObserver: ResizeObserver | undefined
const onViewportChange = () => updateIndicator()

onMounted(() => {
  window.addEventListener('resize', onViewportChange, { passive: true })
  window.addEventListener('scroll', onViewportChange, { passive: true })
  if (window.ResizeObserver) {
    resizeObserver = new ResizeObserver(() => updateIndicator())
    if (groupRef.value) resizeObserver.observe(groupRef.value)
  }
  updateIndicator()
})

watch(
  () => props.activeKey,
  (next) => { if (next) setActiveByKey(next) },
  { immediate: true },
)

onUnmounted(() => {
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange)
  if (resizeObserver) resizeObserver.disconnect()
})

provide('fluid-nav-group', {
  registerItem,
  unregisterItem,
  setListRef,
  setActiveItem,
  setActiveByKey,
  activeItemRef,
  duration: props.duration,
})
</script>
