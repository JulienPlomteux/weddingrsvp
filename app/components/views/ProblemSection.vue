<script setup lang="ts">
import { Motion } from 'motion-v'
import { Target, Monitor, Megaphone, TrendingUp } from 'lucide-vue-next'
import Globe from '~/components/ui/globe/Globe.vue'

const { t, locale } = useI18n()

const lang = computed(() => locale.value === 'fr' ? 'fr' : 'en')

const offerings = [
  {
    icon: Target,
    title: { en: 'AI-Powered Leads', fr: 'Leads par IA' },
    desc: {
      en: { pre: 'We filter noise so you only reach', keyword: 'ready buyers', post: '' },
      fr: { pre: 'Filtrez le bruit, ciblez les', keyword: 'acheteurs pr\xeats', post: '\u00e0 acheter' },
    },
  },
  {
    icon: Monitor,
    title: { en: 'Websites That Convert', fr: 'Sites qui Convertissent' },
    desc: {
      en: { pre: 'Fast, beautiful, built for', keyword: 'conversions', post: '' },
      fr: { pre: 'Rapides, beaux, con\xe7us pour la', keyword: 'conversion', post: '' },
    },
  },
  {
    icon: Megaphone,
    title: { en: 'Digital Advertising', fr: 'Publicit\xe9 Num\xe9rique' },
    desc: {
      en: { pre: 'AI-optimized campaigns on', keyword: 'Google & Meta', post: '' },
      fr: { pre: 'Campagnes IA sur', keyword: 'Google & Meta', post: '' },
    },
  },
  {
    icon: TrendingUp,
    title: { en: 'SEO & Growth', fr: 'SEO & Croissance' },
    desc: {
      en: { pre: 'Dominate', keyword: 'local search', post: 'compounding over time' },
      fr: { pre: 'Dominez la', keyword: 'recherche locale', post: 'sur le long terme' },
    },
  },
]
</script>

<template>
  <section id="why" class="relative bg-mp-paper-alt overflow-hidden">
    <!-- Headline + lede -->
    <div class="pt-16 sm:pt-20 pb-8 px-6">
      <Motion
        :initial="{ opacity: 0, y: 32 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
      >
        <h2 class="text-center font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] text-mp-ink mb-5">
          {{ t('globeSection.headline_pre') }}<br />
          <span class="italic text-mp-amber">{{ t('globeSection.headline_accent') }}</span>
        </h2>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }"
      >
        <p class="text-center text-lg sm:text-xl text-mp-ink-soft max-w-xl mx-auto">
          {{ t('globeSection.lede') }}
        </p>
      </Motion>
    </div>

    <!-- Globe — top half visible, bottom hidden behind cards -->
    <div class="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[512px] lg:h-[512px] mx-auto overflow-hidden">
      <ClientOnly>
        <Globe class="opacity-40" />
      </ClientOnly>
    </div>

    <!-- Cards area — overlaps bottom half of globe -->
    <div class="-mt-40 sm:-mt-48 lg:-mt-64 pb-16 sm:pb-24 px-6">
      <div class="container mx-auto max-w-6xl">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Motion
            v-for="(offering, i) in offerings"
            :key="i"
            :initial="{ opacity: 0, y: 32, scale: 0.96 }"
            :whileInView="{ opacity: 1, y: 0, scale: 1 }"
            :viewport="{ once: true, margin: '-60px' }"
            :transition="{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }"
          >
            <div
              class="group relative bg-white rounded-2xl border border-mp-border p-6 transition-all duration-300 hover:bg-mp-amber-soft hover:border-mp-amber/40 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(255,170,7,0.15)]"
            >
              <!-- Icon -->
              <div
                class="flex items-center justify-center w-11 h-11 rounded-xl bg-mp-amber/20 text-mp-amber mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-mp-amber/30 group-hover:rotate-3"
              >
                <component :is="offering.icon" class="w-5 h-5" />
              </div>

              <!-- Title -->
              <h3 class="font-display text-lg text-mp-ink mb-2 leading-snug">
                {{ offering.title[lang] }}
              </h3>

              <!-- Description with highlighted keyword -->
              <p class="text-mp-ink-mute text-sm leading-relaxed">
                <template v-if="offering.desc[lang].pre">
                  {{ offering.desc[lang].pre }}
                </template>
                <span class="relative inline-block font-semibold text-mp-amber">
                  {{ offering.desc[lang].keyword }}
                  <span
                    class="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-mp-amber/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </span>
                <template v-if="offering.desc[lang].post">
                  {{ offering.desc[lang].post }}
                </template>
              </p>

              <!-- Arrow indicator -->
              <div
                class="mt-4 flex items-center gap-1.5 text-xs font-medium text-mp-amber/0 transition-all duration-300 group-hover:text-mp-amber/70"
              >
                <span>{{ lang === 'fr' ? 'En savoir plus' : 'Learn more' }}</span>
                <svg class="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </Motion>
        </div>
      </div>
    </div>
  </section>
</template>
