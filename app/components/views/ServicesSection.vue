<script setup lang="ts">
import { Motion } from 'motion-v'
import { Home, Scale, Stethoscope, Building2, Layers, HeartPulse, ChevronRight } from 'lucide-vue-next'

const { t, tm, rt } = useI18n()

const industryKeys = ['home', 'legal', 'franchise', 'medical', 'platforms', 'hospital'] as const
type IndustryKey = typeof industryKeys[number]

const iconMap: Record<IndustryKey, unknown> = {
  home: Home,
  legal: Scale,
  franchise: Building2,
  medical: Stethoscope,
  platforms: Layers,
  hospital: HeartPulse,
}

const active = ref<IndustryKey>('home')

const industries = computed(() =>
  industryKeys.map(k => {
    const subs = tm(`industries.items.${k}.subs`) as unknown
    return {
      key: k,
      name: t(`industries.items.${k}.name`),
      icon: iconMap[k],
      subs: Array.isArray(subs) ? subs.map(item => rt(item as never)) : [],
    }
  }),
)

const activeIndustry = computed(() => industries.value.find(i => i.key === active.value)!)
</script>

<template>
  <section id="services" class="py-24 sm:py-32 bg-mp-paper">
    <div class="container mx-auto px-6 lg:px-12">

      <Motion
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.6 }"
      >
        <div class="max-w-3xl mb-14">
          <span class="inline-block text-xs font-semibold tracking-widest uppercase text-mp-amber-dark mb-4">
            {{ $t('industries.eyebrow') }}
          </span>
          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-mp-ink mb-5">
            {{ $t('industries.headline_pre') }}
            <span class="italic text-mp-amber">{{ $t('industries.headline_accent') }}</span>
          </h2>
          <p class="text-lg text-mp-ink-soft leading-relaxed">
            {{ $t('industries.subline') }}
          </p>
        </div>
      </Motion>

      <div class="grid lg:grid-cols-[320px_1fr] gap-8 lg:gap-12 items-start">
        <!-- Industry rail -->
        <div class="flex flex-col gap-2">
          <Motion
            v-for="(ind, i) in industries"
            :key="ind.key"
            as="button"
            type="button"
            class="group flex items-center gap-3 px-5 py-4 rounded-2xl text-left transition-all duration-300 border hover:-translate-y-0.5"
            :class="active === ind.key
              ? 'bg-mp-ink text-white border-mp-ink shadow-lg shadow-mp-ink/20'
              : 'bg-mp-paper text-mp-ink border-mp-border hover:border-mp-amber hover:bg-mp-amber-soft/40 hover:shadow-md'"
            :initial="{ opacity: 0, x: -16 }"
            :whileInView="{ opacity: 1, x: 0 }"
            :viewport="{ once: true, margin: '-60px' }"
            :transition="{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }"
            @click="active = ind.key"
            @mouseenter="active = ind.key"
          >
            <component
              :is="ind.icon"
              class="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
              :class="active === ind.key ? 'text-mp-amber' : 'text-mp-ink-soft group-hover:text-mp-amber-dark'"
            />
            <span class="font-semibold text-sm flex-1">{{ ind.name }}</span>
            <ChevronRight
              class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              :class="active === ind.key ? 'translate-x-0.5 text-mp-amber' : 'text-mp-ink-mute'"
            />
          </Motion>
        </div>

        <!-- Active panel -->
        <div class="relative min-h-[420px] rounded-3xl bg-mp-paper-alt border border-mp-border p-8 sm:p-12 overflow-hidden">
          <div
            class="mp-float pointer-events-none absolute inset-0 opacity-60"
            style="background: radial-gradient(60% 60% at 90% 0%, rgba(255,170,7,0.18), transparent 70%);"
          />
          <Transition name="industry-fade" mode="out-in">
            <div :key="activeIndustry.key" class="relative">
              <div class="flex items-center gap-3 mb-6">
                <span class="w-12 h-12 rounded-2xl bg-mp-amber-soft text-mp-amber-dark flex items-center justify-center">
                  <component :is="activeIndustry.icon" class="w-6 h-6" />
                </span>
                <h3 class="font-display text-3xl sm:text-4xl text-mp-ink">{{ activeIndustry.name }}</h3>
              </div>

              <div class="grid sm:grid-cols-2 gap-3">
                <div
                  v-for="(sub, i) in activeIndustry.subs"
                  :key="sub"
                  class="sub-tile group flex items-center justify-between gap-4 px-5 py-4 rounded-xl bg-white border border-mp-border hover:border-mp-amber hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
                  :style="{ animationDelay: `${i * 60}ms` }"
                >
                  <span class="font-medium text-mp-ink">{{ sub }}</span>
                  <ChevronRight class="w-4 h-4 text-mp-ink-mute transition-transform duration-300 group-hover:translate-x-1 group-hover:text-mp-amber-dark" />
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.industry-fade-enter-active,
.industry-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.industry-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.industry-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.sub-tile {
  opacity: 0;
  transform: translateY(8px);
  animation: sub-tile-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes sub-tile-in {
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .sub-tile {
    opacity: 1;
    transform: none;
    animation: none;
  }
}
</style>
