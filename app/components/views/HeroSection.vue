<script setup lang="ts">
import { Motion } from 'motion-v'
</script>

<template>
  <section
    id="hero"
    class="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-28 pb-32 sm:pb-40 overflow-x-clip text-white bg-[#0a0404]"
  >
    <!-- Background video -->
    <video
      class="pointer-events-none absolute inset-0 w-full h-full object-cover z-0"
      src="/backgroundvideo.mp4"
      autoplay
      loop
      muted
      playsinline
      aria-hidden="true"
    />

    <!-- Dark overlay for text legibility -->
    <div class="pointer-events-none absolute inset-0 bg-black/50 z-[1]" />

    <!-- Vignette to deepen edges -->
    <div
      class="pointer-events-none absolute inset-0 z-[2]"
      style="background: radial-gradient(ellipse 80% 60% at 50% 40%, transparent 40%, rgba(0,0,0,0.55) 100%);"
    />

    <div class="container mx-auto px-6 lg:px-12 relative z-10">
      <div class="max-w-5xl mx-auto text-center">
        <Motion
          :initial="{ opacity: 0, y: 28 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }"
        >
          <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[6rem] font-extrabold
                     tracking-tight leading-[1.02] text-white mb-7">
            {{ $t('hero.headline_pre') }}<sup class="text-mp-amber text-[0.45em] align-super ml-1">*</sup><br class="hidden sm:block" />
            {{ $t('hero.headline_accent') }}
          </h1>
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ delay: 0.18, duration: 0.5 }"
        >
          <p class="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            {{ $t('hero.subline') }}
          </p>
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ delay: 0.28, duration: 0.5 }"
        >
          <form
            class="hero-form max-w-xl mx-auto flex items-center gap-2 p-1.5
                   bg-white rounded-full shadow-2xl shadow-black/40"
            @submit.prevent
          >
            <input
              type="email"
              :placeholder="$t('hero.cta_primary')"
              class="flex-1 min-w-0 bg-transparent px-5 py-3 text-mp-ink placeholder:text-mp-ink-mute
                     text-sm sm:text-base outline-none"
            >
            <button
              type="submit"
              class="cta-go group relative shrink-0 inline-flex items-center gap-2 rounded-full
                     bg-mp-amber hover:bg-mp-amber-dark transition-all duration-300
                     text-mp-ink font-semibold px-5 sm:px-6 py-3 text-sm sm:text-base
                     shadow-[0_8px_24px_-8px_rgba(255,170,7,0.7)]
                     hover:shadow-[0_12px_32px_-6px_rgba(255,170,7,0.9)]
                     hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]
                     overflow-hidden"
            >
              <!-- Shimmer sweep -->
              <span class="cta-shimmer pointer-events-none absolute inset-0 -translate-x-full
                           group-hover:translate-x-full transition-transform duration-700 ease-out
                           bg-gradient-to-r from-transparent via-white/50 to-transparent" />

              <!-- Sparkle icon -->
              <svg class="cta-sparkle relative w-4 h-4 -ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l1.8 5.5L19 9l-5.2 1.5L12 16l-1.8-5.5L5 9l5.2-1.5L12 2zM19 14l.9 2.6L22 17l-2.1.4L19 20l-.9-2.6L16 17l2.1-.4L19 14zM5 15l.7 2L8 17.7l-2.3.3L5 20l-.7-2L2 17.7 4.3 17 5 15z" />
              </svg>

              <span class="relative">{{ $t('hero.cta_secondary') }}</span>

              <!-- Arrow with slide animation -->
              <svg class="cta-arrow relative w-4 h-4 transition-transform duration-300
                          group-hover:translate-x-1"
                   fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>

          <div class="mt-5 flex items-center justify-center gap-2 text-xs text-white/60">
            <span class="flex items-center gap-0.5 text-mp-amber" aria-hidden="true">
              <svg v-for="i in 5" :key="i" class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.05.92a1 1 0 011.9 0l1.9 5.84a1 1 0 00.95.69h6.14a1 1 0 01.59 1.81l-4.97 3.61a1 1 0 00-.36 1.12l1.9 5.84a1 1 0 01-1.54 1.12l-4.97-3.61a1 1 0 00-1.18 0l-4.97 3.61a1 1 0 01-1.54-1.12l1.9-5.84a1 1 0 00-.36-1.12L.47 9.26a1 1 0 01.59-1.81h6.14a1 1 0 00.95-.69L9.05.92z" />
              </svg>
            </span>
            <span>{{ $t('hero.trust') }}</span>
          </div>
        </Motion>

      </div>
    </div>

    <!-- Diagonal striped transition — exact kingkong.co technique.
         A separate skewed `.hero-bg-container` paints the next section's
         color (the wedge), and `.hero-stripes-band` is a 12×10 skewed grid
         holding short colored spans placed in scattered cells. The whole
         construct extends below the section so the next section flows
         seamlessly under it. -->
    <div class="hero-bg-container" aria-hidden="true">
      <div class="hero-bg-fill"></div>
    </div>
    <div class="hero-stripes-band" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

  </section>
</template>

<style scoped>
/* ── CTA "GO" button — idle pulse + sparkle wiggle ── */
.cta-go {
  animation: cta-pulse 2.4s ease-in-out infinite;
}
.cta-go:hover {
  animation: none;
}
.cta-sparkle {
  animation: cta-sparkle-spin 3.2s ease-in-out infinite;
  transform-origin: center;
}
.cta-go:hover .cta-sparkle {
  animation: cta-sparkle-burst 0.6s ease-out;
}

@keyframes cta-pulse {
  0%, 100% {
    box-shadow: 0 8px 24px -8px rgba(255, 170, 7, 0.6),
                0 0 0 0 rgba(255, 170, 7, 0.45);
  }
  50% {
    box-shadow: 0 8px 24px -8px rgba(255, 170, 7, 0.8),
                0 0 0 10px rgba(255, 170, 7, 0);
  }
}

@keyframes cta-sparkle-spin {
  0%, 100% { transform: rotate(0deg) scale(1); }
  50%      { transform: rotate(15deg) scale(1.12); }
}

@keyframes cta-sparkle-burst {
  0%   { transform: rotate(0deg) scale(1); }
  40%  { transform: rotate(180deg) scale(1.4); }
  100% { transform: rotate(360deg) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .cta-go, .cta-sparkle { animation: none !important; }
}

/* ── Diagonal striped transition — kingkong.co technique ──
   Two co-located skewed blocks anchored to the section bottom:
   1. `.hero-bg-container` paints a clean diagonal wedge in the next
      section's color so the join is seamless.
   2. `.hero-stripes-band` is a 12×10 skewed grid holding short colored
      span rectangles placed in scattered cells. Because the grid is
      skewed by -8°/-11°, the rectangles read as diagonals.
   Both extend below the section via negative bottom-margin so the wedge
   flows seamlessly under the next section. */

/* Wedge: a thin skewed band of the next-section color anchored at the
   bottom. Width is wider than the section so the skew never leaves a
   triangular gap on the right edge. The negative `bottom` lets it
   bleed slightly into the next section for a seamless join. */
.hero-bg-container {
  position: absolute;
  left: -5%;
  right: -5%;
  bottom: -6vw;
  width: 110%;
  height: 18vw;
  background: var(--color-mp-paper-alt, #f7f8fa);
  transform: skewY(-6deg);
  transform-origin: 50% 100%;
  pointer-events: none;
  z-index: 3;
}
.hero-bg-fill { display: none; }

/* Stripes grid: same skew as the wedge, but taller than it so its upper
   rows land in the dark area above the diagonal edge. */
.hero-stripes-band {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -6vw;
  width: 100%;
  height: 32vw;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(10, 1fr);
  transform: skewY(-6deg);
  transform-origin: 50% 100%;
  pointer-events: none;
  z-index: 4;
}

@media (min-width: 768px) {
  .hero-bg-container {
    height: 14vw;
    bottom: -5vw;
    transform: skewY(-5deg);
  }
  .hero-stripes-band {
    height: 24vw;
    bottom: -5vw;
    transform: skewY(-5deg);
  }
}

.hero-stripes-band > span {
  display: block;
  align-self: stretch;
  justify-self: stretch;
}

/* ── Exact kingkong .has-stripes:nth-of-type(8n+1) layout, with the
      lime palette swapped for our amber palette. ──
      lime #ecfec6 → soft amber #ffe9b3
      green #6ee268 → amber #ffaa07
      pale-green #b4fa88 → light amber #ffcc66 */
.hero-stripes-band > span:nth-child(1) {
  grid-column: 3 / span 3;
  grid-row: 4;
  background: #ffe9b3;
}
.hero-stripes-band > span:nth-child(2) {
  grid-column: 1 / span 2;
  grid-row: 5;
  background: #ffaa07;
}
.hero-stripes-band > span:nth-child(3) {
  grid-column: 11 / span 2;
  grid-row: 5;
  background: #ffaa07;
}
.hero-stripes-band > span:nth-child(4) {
  grid-column: 8 / span 3;
  grid-row: 6;
  background: #ffe9b3;
}
.hero-stripes-band > span:nth-child(5) {
  grid-column: 1 / span 4;
  grid-row: 7;
  background: #ffaa07;
}
.hero-stripes-band > span:nth-child(6) {
  grid-column: 10 / span 3;
  grid-row: 9;
  background: #ffaa07;
}
.hero-stripes-band > span:nth-child(7) {
  grid-column: 11 / span 2;
  grid-row: 10;
  background: #ffcc66;
}
</style>
