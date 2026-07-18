<script setup lang="ts">
import { Motion } from 'motion-v'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-vue-next'

interface ClientSlide {
  name: string
  website: string
  desktop: string
  mobile: string
  bg: string
}

const slides: ClientSlide[] = [
  {
    name: 'TerrasseMtl',
    website: 'https://terrassemtl.ca',
    desktop: '/screenshots/terrassemtl-desktop.webp',
    mobile: '/screenshots/terrassemtl-mobile.webp',
    bg: '#120e1e',
  },
  {
    name: 'DuckNSeek',
    website: 'https://ducknseek.com',
    desktop: '/screenshots/ducknseek-desktop.webp',
    mobile: '/screenshots/ducknseek-mobile.webp',
    bg: '#09141e',
  },
  {
    name: 'EntretienPro MTL',
    website: 'https://entretienpromtl.ca',
    desktop: '/screenshots/EntretienPro MTL-desktop.webp',
    mobile: '/screenshots/EntretienPro MTL-mobile.webp',
    bg: '#0b1620',
  },
  {
    name: 'Vertical Garden',
    website: 'https://verticalgarden.ca',
    desktop: '/screenshots/Vertical Garden-desktop.webp',
    mobile: '/screenshots/Vertical Garden-mobile.webp',
    bg: '#102014',
  },
  {
    name: 'NeoDrinks',
    website: 'https://www.neodrinks.ca',
    desktop: '/screenshots/neodrinks-desktop.webp',
    mobile: '/screenshots/neodrinks-mobile.webp',
    bg: '#1a1028',
  },
]

const activeIdx = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const currentSlide = computed(() => slides[activeIdx.value])

const start = () => {
  stop()
  timer = setInterval(() => {
    if (!paused.value) {
      activeIdx.value = (activeIdx.value + 1) % slides.length
    }
  }, 4500)
}
const stop = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
const goto = (i: number) => {
  activeIdx.value = (i + slides.length) % slides.length
  start()
}
const next = () => goto(activeIdx.value + 1)
const prev = () => goto(activeIdx.value - 1)

const visitSite = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const handleDesktopError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
  const parent = target.parentElement
  if (parent) {
    parent.style.background = `linear-gradient(135deg, ${currentSlide.value.bg} 0%, ${lightenColor(currentSlide.value.bg, 30)} 100%)`
    const label = document.createElement('div')
    label.className = 'absolute inset-0 flex flex-col items-center justify-center text-white/70 text-xs font-medium tracking-wider uppercase'
    label.innerHTML = `<span>${currentSlide.value.name}</span><span class="text-[10px] mt-1 opacity-60">${currentSlide.value.website.replace(/^https?:\/\//, '').replace(/^www\./, '')}</span>`
    parent.appendChild(label)
  }
}

const handleMobileError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
  const parent = target.parentElement
  if (parent) {
    parent.style.background = `linear-gradient(180deg, ${currentSlide.value.bg} 0%, ${lightenColor(currentSlide.value.bg, 20)} 100%)`
  }
}

const lightenColor = (hex: string, percent: number): string => {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, (num >> 16) + Math.round(255 * percent / 100))
  const g = Math.min(255, ((num >> 8) & 0x00FF) + Math.round(255 * percent / 100))
  const b = Math.min(255, (num & 0x0000FF) + Math.round(255 * percent / 100))
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`
}

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section
    id="results-clients"
    class="py-24 sm:py-32 bg-mp-paper"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <div class="container mx-auto px-6 lg:px-12">

      <Motion
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.6 }"
      >
        <div class="max-w-3xl mx-auto text-center mb-16">
          <span class="inline-block text-xs font-semibold tracking-widest uppercase text-mp-amber-dark mb-4">
            {{ $t('clients.eyebrow') }}
          </span>
          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-mp-ink mb-5">
            {{ $t('clients.headline_pre') }}
            <span class="italic text-mp-amber">{{ $t('clients.headline_accent') }}</span>
          </h2>
          <p class="text-lg text-mp-ink-soft leading-relaxed">
            {{ $t('clients.subline') }}
          </p>
        </div>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 32 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
      >
        <div class="relative max-w-5xl mx-auto px-6 sm:px-10">

          <!-- Stage -->
          <div class="relative">
            <Transition name="device-fade" mode="out-in">
              <div :key="activeIdx" class="relative flex items-end justify-center">
                <!-- ───────── MacBook Pro 14" ───────── -->
                <div class="mbp w-full max-w-3xl">
                  <!-- Lid: aluminum frame -->
                  <div class="mbp-lid">
                    <!-- Black bezel around the screen -->
                    <div class="mbp-bezel">
                      <!-- Camera notch (modern MBP) -->
                      <div class="mbp-notch">
                        <span class="mbp-camera" />
                      </div>
                      <!-- Display surface -->
                      <div
                        class="mbp-screen"
                        @click="visitSite(currentSlide.website)"
                        style="cursor: pointer;"
                      >
                        <img
                          :src="currentSlide.desktop"
                          :alt="`${currentSlide.name} - desktop screenshot`"
                          class="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                          @error="handleDesktopError"
                        />
                      </div>
                    </div>
                  </div>

                  <!-- Hinge plate -->
                  <div class="mbp-hinge" />
                  <!-- Base plate (slightly wider than the lid, suggests laptop body) -->
                  <div class="mbp-base">
                    <div class="mbp-base-cutout" />
                  </div>
                  <!-- Subtle shadow under the laptop -->
                  <div class="mbp-shadow" />
                </div>

                <!-- iPhone overlay (decorative) -->
                <div class="hidden md:block absolute -bottom-2 -right-2 lg:right-6 z-10">
                  <div class="iphone">
                    <div class="iphone-screen">
                      <div class="iphone-island" />
                      <img
                        :src="currentSlide.mobile"
                        :alt="`${currentSlide.name} - mobile screenshot`"
                        class="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                        @error="handleMobileError"
                      />
                    </div>
                  </div>
                </div>

                <!-- Client label -->
                <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                  <a
                    :href="currentSlide.website"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur shadow-md border border-mp-border/60 text-xs font-medium text-mp-ink hover:border-mp-amber hover:text-mp-amber-dark transition-colors pointer-events-auto"
                  >
                    <span>{{ currentSlide.name }}</span>
                    <ExternalLink class="w-3 h-3" />
                  </a>
                </div>
              </div>
            </Transition>
          </div>

          <!-- Arrows -->
          <button
            type="button"
            :aria-label="$t('clients.prev')"
            class="absolute top-1/2 -translate-y-1/2 left-0 sm:-left-2 w-11 h-11 rounded-full bg-white border border-mp-border shadow-md flex items-center justify-center hover:border-mp-amber hover:text-mp-amber-dark transition-colors z-20"
            @click="prev"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>
          <button
            type="button"
            :aria-label="$t('clients.next')"
            class="absolute top-1/2 -translate-y-1/2 right-0 sm:-right-2 w-11 h-11 rounded-full bg-white border border-mp-border shadow-md flex items-center justify-center hover:border-mp-amber hover:text-mp-amber-dark transition-colors z-20"
            @click="next"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>

        <!-- Dots -->
        <div class="mt-12 flex items-center justify-center gap-2">
          <button
            v-for="(_, i) in slides"
            :key="i"
            type="button"
            :aria-label="`Slide ${i + 1}`"
            class="h-2 rounded-full transition-all duration-300"
            :class="i === activeIdx ? 'w-8 bg-mp-amber' : 'w-2 bg-mp-border hover:bg-mp-ink-mute'"
            @click="goto(i)"
          />
        </div>
      </Motion>
    </div>
  </section>
</template>

<style scoped>
/* ───────── MacBook Pro mockup ───────── */
.mbp {
  position: relative;
}

/* Aluminum lid frame */
.mbp-lid {
  position: relative;
  border-radius: 14px 14px 4px 4px;
  padding: 12px;
  background:
    linear-gradient(180deg, #d6d6d8 0%, #b8b8bc 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -1px 0 rgba(0, 0, 0, 0.20),
    0 22px 40px -16px rgba(15, 23, 42, 0.30);
}

/* Black bezel */
.mbp-bezel {
  position: relative;
  border-radius: 6px;
  padding: 10px;
  background: #0b0b0d;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.04),
    inset 0 0 0 2px rgba(0, 0, 0, 0.85);
}

/* Camera notch (top center) */
.mbp-notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 22%;
  max-width: 180px;
  height: 18px;
  background: #0b0b0d;
  border-radius: 0 0 12px 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}
.mbp-camera {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #1d1d1f;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.15),
    inset 0 0 4px rgba(255, 255, 255, 0.10);
}

/* Display surface */
.mbp-screen {
  position: relative;
  aspect-ratio: 16 / 10.4;
  border-radius: 2px;
  overflow: hidden;
  background:
    linear-gradient(135deg, var(--color-mp-paper-alt) 0%, #ffffff 60%, #f0f2f6 100%);
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.15),
    inset 0 0 60px rgba(0, 0, 0, 0.05);
}

/* Hinge plate (between lid and base) */
.mbp-hinge {
  position: relative;
  height: 6px;
  width: 100%;
  background:
    linear-gradient(180deg, #9a9a9e 0%, #6f6f73 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.20),
    inset 0 -1px 0 rgba(0, 0, 0, 0.30);
}

/* Base / underside seen at the bottom edge, slightly wider than the lid */
.mbp-base {
  position: relative;
  height: 14px;
  width: 104%;
  margin-left: -2%;
  background:
    linear-gradient(180deg, #c8c8cb 0%, #9b9b9e 60%, #6e6e72 100%);
  border-radius: 0 0 18px 18px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.40),
    inset 0 -1px 0 rgba(0, 0, 0, 0.25),
    0 14px 30px -10px rgba(15, 23, 42, 0.25);
}

/* Trackpad / underside cutout (the curved bottom indent) */
.mbp-base-cutout {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 18%;
  height: 5px;
  background: #4a4a4d;
  border-radius: 0 0 8px 8px;
  box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.40);
}

/* Soft floor shadow */
.mbp-shadow {
  margin-top: 14px;
  height: 18px;
  background: radial-gradient(50% 100% at 50% 0%, rgba(15, 23, 42, 0.18), transparent 70%);
  filter: blur(2px);
}

/* ───────── iPhone (companion device) ───────── */
.iphone {
  width: 9rem;
  border-radius: 2.2rem;
  padding: 6px;
  background: linear-gradient(180deg, #2a2a2c 0%, #18181a 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    0 18px 40px -10px rgba(15, 23, 42, 0.45);
}
@media (min-width: 1024px) {
  .iphone { width: 10rem; }
}
.iphone-screen {
  position: relative;
  aspect-ratio: 9 / 19;
  border-radius: 1.7rem;
  background: linear-gradient(135deg, var(--color-mp-paper-alt) 0%, #ffffff 70%);
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.20);
}
.iphone-island {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 38%;
  height: 14px;
  background: #0b0b0d;
  border-radius: 999px;
}

/* ───────── Slide transition ───────── */
.device-fade-enter-active,
.device-fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.device-fade-enter-from {
  opacity: 0;
  transform: translateX(40px);
}
.device-fade-leave-to {
  opacity: 0;
  transform: translateX(-40px);
}
</style>
