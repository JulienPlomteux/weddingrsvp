<script setup lang="ts">
import { Motion } from 'motion-v'
import { Search, MapPin, Globe, MessageSquare, Megaphone, Video, Pause, Play, ArrowRight } from 'lucide-vue-next'

const { t } = useI18n()

const itemKeys = ['ranking', 'lsa', 'website', 'chat', 'ads', 'video'] as const
type ItemKey = typeof itemKeys[number]

const iconMap: Record<ItemKey, unknown> = {
  ranking: Search,
  lsa: MapPin,
  website: Globe,
  chat: MessageSquare,
  ads: Megaphone,
  video: Video,
}

const items = computed(() =>
  itemKeys.map(k => ({
    key: k,
    icon: iconMap[k],
    tag: t(`solutionsCarousel.items.${k}.tag`),
    title: t(`solutionsCarousel.items.${k}.title`),
    desc: t(`solutionsCarousel.items.${k}.desc`),
  })),
)

const activeIdx = ref(0)
const playing = ref(true)
let timer: ReturnType<typeof setInterval> | null = null

const start = () => {
  stop()
  timer = setInterval(() => {
    activeIdx.value = (activeIdx.value + 1) % items.value.length
  }, 5000)
}
const stop = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
const togglePlay = () => {
  playing.value = !playing.value
  playing.value ? start() : stop()
}
const goto = (i: number) => {
  activeIdx.value = i
  if (playing.value) start()
}

onMounted(() => { if (playing.value) start() })
onBeforeUnmount(stop)

const active = computed(() => items.value[activeIdx.value]!)
</script>

<template>
  <section id="results" class="py-24 sm:py-32 bg-mp-paper-alt overflow-hidden">
    <div class="container mx-auto px-6 lg:px-12">

      <Motion
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.6 }"
      >
        <div class="max-w-3xl mb-14">
          <span class="inline-block text-xs font-semibold tracking-widest uppercase text-mp-amber-dark mb-4">
            {{ $t('solutionsCarousel.eyebrow') }}
          </span>
          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-mp-ink mb-5">
            {{ $t('solutionsCarousel.headline_pre') }}
            <span class="italic text-mp-amber">{{ $t('solutionsCarousel.headline_accent') }}</span>
          </h2>
          <p class="text-lg text-mp-ink-soft leading-relaxed">
            {{ $t('solutionsCarousel.subline') }}
          </p>
        </div>
      </Motion>

      <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[460px]">
        <!-- Text panel -->
        <Transition name="slide-fade" mode="out-in">
          <div :key="active.key" class="relative">
            <span class="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-mp-amber-soft text-mp-amber-dark text-xs font-semibold uppercase tracking-wider">
              <component :is="active.icon" class="w-3.5 h-3.5" />
              {{ active.tag }}
            </span>
            <h3 class="font-display text-3xl sm:text-4xl lg:text-5xl text-mp-ink mb-5 leading-tight">
              {{ active.title }}
            </h3>
            <p class="text-lg text-mp-ink-soft leading-relaxed mb-8 max-w-lg">
              {{ active.desc }}
            </p>
            <a href="#contact" class="inline-flex items-center gap-2 text-mp-amber-dark font-semibold hover:gap-3 transition-all">
              {{ $t('solutionsCarousel.learn_more') }}
              <ArrowRight class="w-4 h-4" />
            </a>
          </div>
        </Transition>

        <!-- Visual panel -->
        <Transition name="slide-fade" mode="out-in">
          <div :key="active.key" class="relative aspect-[5/4] rounded-3xl bg-gradient-to-br from-mp-navy to-mp-navy-soft overflow-hidden shadow-xl">
            <div
              class="absolute inset-0 opacity-70"
              style="background: radial-gradient(60% 60% at 50% 30%, rgba(255,170,7,0.30), transparent 70%);"
            />
            <component
              :is="active.icon"
              class="absolute inset-0 m-auto w-32 h-32 text-white/80"
              :stroke-width="1.25"
            />
          </div>
        </Transition>
      </div>

      <!-- Carousel controls -->
      <div class="mt-12 flex items-center gap-4 flex-wrap">
        <button
          type="button"
          :aria-label="playing ? 'Pause' : 'Play'"
          class="w-11 h-11 rounded-full bg-mp-ink text-white flex items-center justify-center hover:bg-mp-amber hover:text-mp-ink transition-colors"
          @click="togglePlay"
        >
          <Pause v-if="playing" class="w-4 h-4" fill="currentColor" />
          <Play v-else class="w-4 h-4" fill="currentColor" />
        </button>

        <div class="flex-1 flex flex-wrap gap-2">
          <button
            v-for="(it, i) in items"
            :key="it.key"
            type="button"
            class="px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase border transition-all duration-200"
            :class="i === activeIdx
              ? 'bg-mp-ink text-white border-mp-ink'
              : 'bg-transparent text-mp-ink-soft border-mp-border hover:border-mp-amber hover:text-mp-amber-dark'"
            @click="goto(i)"
          >
            {{ it.tag }}
          </button>
        </div>

        <!-- Progress -->
        <div class="w-full mt-2 h-0.5 bg-mp-border rounded-full overflow-hidden">
          <div
            class="h-full bg-mp-amber transition-all"
            :style="{ width: `${((activeIdx + 1) / items.length) * 100}%`, transitionDuration: '500ms' }"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.45s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}
</style>
