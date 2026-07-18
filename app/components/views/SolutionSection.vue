<script setup lang="ts">
import { Motion } from 'motion-v'
import { Check, Play } from 'lucide-vue-next'

const { tm, rt } = useI18n()

const bullets = computed(() => {
  const raw = tm('leadsAi.bullets') as unknown
  return Array.isArray(raw) ? raw.map(item => rt(item as never)) : []
})
</script>

<template>
  <section class="py-24 sm:py-32 bg-mp-paper-alt">
    <div class="container mx-auto px-6 lg:px-12">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        <Motion
          :initial="{ opacity: 0, x: -32 }"
          :whileInView="{ opacity: 1, x: 0 }"
          :viewport="{ once: true, margin: '-80px' }"
          :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
          class="lg:order-1"
        >
          <div class="relative aspect-[4/3] rounded-3xl bg-mp-navy overflow-hidden shadow-xl">
            <div
              class="absolute inset-0 opacity-60"
              style="background: radial-gradient(60% 60% at 70% 30%, rgba(255,170,7,0.30), transparent 70%);"
            />
            <button
              type="button"
              aria-label="Play"
              class="absolute inset-0 m-auto w-20 h-20 rounded-full bg-mp-amber shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Play class="w-7 h-7 text-mp-ink" fill="currentColor" />
            </button>
            <span class="absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white text-xs font-semibold tracking-wider uppercase">
              <span class="w-1.5 h-1.5 rounded-full bg-mp-amber animate-pulse" />
              IA
            </span>
          </div>
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, margin: '-80px' }"
          :transition="{ duration: 0.6 }"
          class="lg:order-2"
        >
          <span class="inline-block text-xs font-semibold tracking-widest uppercase text-mp-amber-dark mb-4">
            {{ $t('leadsAi.eyebrow') }}
          </span>
          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-mp-ink mb-6">
            {{ $t('leadsAi.headline_pre') }}
            <span class="italic text-mp-amber">{{ $t('leadsAi.headline_accent') }}</span>
          </h2>
          <p class="text-lg text-mp-ink-soft leading-relaxed mb-8 max-w-xl">
            {{ $t('leadsAi.lede') }}
          </p>

          <ul v-if="bullets.length" class="space-y-4 mb-10">
            <Motion
              v-for="(b, i) in bullets"
              :key="i"
              as="li"
              class="flex items-start gap-3"
              :initial="{ opacity: 0, x: 12 }"
              :whileInView="{ opacity: 1, x: 0 }"
              :viewport="{ once: true, margin: '-60px' }"
              :transition="{ duration: 0.45, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }"
            >
              <span class="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-mp-amber-soft text-mp-amber-dark flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:rotate-6">
                <Check class="w-3.5 h-3.5" :stroke-width="3" />
              </span>
              <span class="text-mp-ink leading-relaxed">{{ b }}</span>
            </Motion>
          </ul>

          <a href="#contact" class="mp-btn mp-btn-primary">
            {{ $t('leadsAi.cta') }}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.25">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </Motion>
      </div>
    </div>
  </section>
</template>
