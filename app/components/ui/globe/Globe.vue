<template>
  <div
    ref="containerRef"
    :class="cn('absolute inset-0 flex items-center justify-center overflow-hidden', props.class)"
    aria-hidden="true"
  >
    <canvas ref="globeCanvasRef" style="width: 100%; height: 100%;" />
  </div>
</template>

<script lang="ts" setup>
import { cn } from '~/lib/utils'
import createGlobe from 'cobe'

defineOptions({ name: 'Globe' })

interface GlobeProps {
  class?: string
  rotationSpeed?: number
  theta?: number
}

const props = withDefaults(defineProps<GlobeProps>(), {
  rotationSpeed: 0.0008,
  theta: 0.3,
})

const containerRef = ref<HTMLDivElement>()
const globeCanvasRef = ref<HTMLCanvasElement>()

let phi = 0
let currentW = 0
let currentH = 0
let globeInstance: ReturnType<typeof createGlobe> | null = null
let animationId: number | null = null
let resizeObserver: ResizeObserver | null = null

const dpr = Math.min(window.devicePixelRatio ?? 1, 2)

function startAnimation() {
  const step = () => {
    phi += props.rotationSpeed
    globeInstance?.update({ phi, width: currentW, height: currentH })
    animationId = requestAnimationFrame(step)
  }
  animationId = requestAnimationFrame(step)
}

onMounted(() => {
  const canvas = globeCanvasRef.value
  const container = containerRef.value
  if (!canvas || !container) return

  const setSize = () => {
    currentW = container.offsetWidth * dpr
    currentH = container.offsetHeight * dpr
  }

  setSize()
  if (currentW === 0 || currentH === 0) return

  globeInstance = createGlobe(canvas, {
    dark: 1,
    diffuse: 1.2,
    mapSamples: 20000,
    mapBrightness: 3,
    mapBaseBrightness: 0.5,
    baseColor: [0.85, 0.67, 0.2],
    markerColor: [0, 0, 0],
    glowColor: [0.95, 0.75, 0.15],
    devicePixelRatio: dpr,
    width: currentW,
    height: currentH,
    phi: 0,
    theta: props.theta,
    scale: 1,
    opacity: 1,
    offset: [0, 0],
    markers: [],
  })

  let resizeTimer: ReturnType<typeof setTimeout>
  resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      setSize()
      globeInstance?.update({ width: currentW, height: currentH })
    }, 100)
  })
  resizeObserver.observe(container)

  startAnimation()
})

onBeforeUnmount(() => {
  if (animationId !== null) cancelAnimationFrame(animationId)
  resizeObserver?.disconnect()
  globeInstance?.destroy()
})
</script>