<script setup lang="ts">
import { Motion } from 'motion-v'
</script>

<template>
  <section class="relative py-28 sm:py-36 bg-mp-navy text-white overflow-hidden">
    <div class="pointer-events-none absolute inset-0 mp-glow-anim" />
    <div
      class="mp-float pointer-events-none absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full opacity-40"
      style="background: radial-gradient(circle, rgba(255,170,7,0.45), transparent 65%);"
    />
    <div
      class="mp-float-alt pointer-events-none absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full opacity-25"
      style="background: radial-gradient(circle, rgba(255,170,7,0.30), transparent 65%);"
    />

    <div class="container mx-auto px-6 lg:px-12 relative">
      <div class="max-w-3xl mx-auto text-center">
        <Motion
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, margin: '-80px' }"
          :transition="{ duration: 0.6 }"
        >
          <span class="inline-block text-xs font-semibold tracking-widest uppercase text-mp-amber mb-6">
            {{ $t('callout.eyebrow') }}
          </span>
          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-[1.05]">
            {{ $t('callout.headline') }}
          </h2>
          <p class="text-lg sm:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
            {{ $t('callout.subline') }}
          </p>
          <a href="#contact" class="mp-btn mp-btn-on-dark text-base">
            {{ $t('callout.cta') }}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.25">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </Motion>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes mp-glow {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.85; }
}
.mp-glow-anim {
  background: radial-gradient(60% 50% at 50% 50%, rgba(255,170,7,0.08), transparent 70%);
  animation: mp-glow 6s ease-in-out infinite;
}
</style>
