<script setup lang="ts">
import { Motion } from 'motion-v'
import { Pause, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const items = [
  { 
    key: 'ranking', 
    tag: 'Ranking', 
    title: 'Rank higher for the charges you handle', 
    desc: 'Rank higher on search engines, reach the customers you want most, and turn online searches into new revenue.',
    image: 'https://www.scorpion.co/images/solutions/ranking/General-Rank-Better.png.2506022322324.webp' 
  },
  { 
    key: 'lsa', 
    tag: 'Local Services Ads', 
    title: 'Local Services Ads', 
    desc: 'Get seen first on Google. Drive calls, trust, and customers from day one with LSA’s.',
    image: 'https://www.scorpion.co/images/solutions/local-service-ads/LSA.png.2506101544246.webp' 
  },
  { 
    key: 'website', 
    tag: 'Website', 
    title: 'A website that retains', 
    desc: 'Websites that build trust, drive revenue, and make you the clear choice. Sites designed to convert, built to grow.',
    image: 'https://www.scorpion.co/images/solutions/website/General-Have-More-People-Choose-You.png.2506022319176.webp' 
  },
  { 
    key: 'chat', 
    tag: 'AI Chat & Online Scheduling', 
    title: 'Be there no matter the hour', 
    desc: 'Never miss an opportunity with 24/7 AI chat that answers questions, books appointments, and converts visitors to clients.',
    image: 'https://www.scorpion.co/images/solutions/scorpion-connect/General-Deliver-The-Right-Message.png.2506022320339.webp' 
  },
  { 
    key: 'ads', 
    tag: 'Digital Advertising', 
    title: 'Smarter advertising. Better cases.', 
    desc: 'AI-powered ads that put you everywhere customers search, driving real revenue, not just leads.',
    image: 'https://www.scorpion.co/images/solutions/advertising-ai/General-Experience-Smart-Advertising.png.2506022323496.webp' 
  },
  { 
    key: 'video', 
    tag: 'Video & Photography', 
    title: 'Showcase your experience', 
    desc: 'Build trust, tell your story, and make your business the clear, unforgettable choice from our award-winning Studios team.',
    image: 'https://www.scorpion.co/images/solutions/video-advertising/General-Video-Advertising.2506022321550.png' 
  },
]

const displayItems = computed(() => {
  const last = items[items.length - 1]
  return [
    { ...last, idx: items.length - 1, _buf: 's' },
    ...items.map((i, idx) => ({ ...i, idx })),
    ...items.slice(0, -1).map((i, idx) => ({ ...i, idx, _buf: 'e' })),
  ]
})

const listRef = ref<HTMLElement | null>(null)
const playing = ref(true)
const intervalId = ref<number | null>(null)
const cardStep = ref(0)
const loopAt = ref(0)
const scrollSnapEnabled = ref(true)
const cooldown = ref(false)
const _currentIndex = ref(0)

const intervalMs = 3250

function calcLoop() {
  if (!listRef.value || listRef.value.children.length < 2) return
  const first = listRef.value.children[0] as HTMLElement
  const second = listRef.value.children[1] as HTMLElement
  cardStep.value = first.offsetWidth + (second.offsetLeft - first.offsetWidth)
  loopAt.value = (1 + items.length) * cardStep.value
}

function doAutoAdvance() {
  if (!listRef.value || !scrollSnapEnabled.value) return
  listRef.value.scrollBy({ left: cardStep.value, behavior: 'smooth' })
}

function jumpTo(idx: number) {
  if (!listRef.value) return
  scrollSnapEnabled.value = false
  listRef.value.style.scrollSnapType = 'none'
  listRef.value.scrollLeft = idx * cardStep.value
  _currentIndex.value = idx
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scrollSnapEnabled.value = true
      listRef.value.style.scrollSnapType = 'x mandatory'
    })
  })
}

function handleScroll() {
  if (!listRef.value) return
  _currentIndex.value = Math.round(listRef.value.scrollLeft / cardStep.value)

  // Forward: past duplicated section, jump to first real card
  if (listRef.value.scrollLeft >= loopAt.value - 1) {
    jumpTo(1)
  }
  // Backward: at buffer card, jump to last duplicated position
  else if (listRef.value.scrollLeft <= 0) {
    jumpTo(1 + items.length - 1)
  }
}

function startAuto() {
  stopAuto()
  intervalId.value = window.setInterval(() => {
    if (!cooldown.value) doAutoAdvance()
  }, intervalMs)
}

function stopAuto() {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
}

function togglePlay() {
  playing.value = !playing.value
  if (playing.value) startAuto()
  else stopAuto()
}

function navigateSlide(dir: number) {
  if (cooldown.value || !listRef.value) return
  cooldown.value = true
  stopAuto()

  listRef.value.scrollBy({ left: dir * cardStep.value, behavior: 'smooth' })

  setTimeout(() => {
    cooldown.value = false
    if (playing.value) startAuto()
  }, 1500)
}

onMounted(() => {
  nextTick(() => {
    calcLoop()
    if (listRef.value) {
      listRef.value.scrollLeft = cardStep.value
    }
    listRef.value?.addEventListener('scroll', handleScroll, { passive: true })
    if (playing.value) startAuto()
  })
})

onBeforeUnmount(() => {
  stopAuto()
  listRef.value?.removeEventListener('scroll', handleScroll)
})

function handleMouseEnter() { stopAuto() }
function handleMouseLeave() { if (playing.value) startAuto() }
</script>

<template>
  <section class="relative w-full">
    <!-- Header -->
    <div class="bg-[#f8fbfc] py-20 sm:py-28">
      <div class="mx-auto px-6 lg:px-12 max-w-7xl text-center lg:text-left">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, margin: '-80px' }"
          :transition="{ duration: 0.7 }"
        >
          <div class="max-w-4xl mx-auto lg:mx-0">
            <span class="inline-block text-xs font-medium tracking-wide text-slate-500 uppercase mb-4">
              Scorpion Marketing Solutions
            </span>
            <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-900 mb-6 leading-tight">
              Lead generation is only the <span class="font-bold">beginning</span>
            </h2>
            <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto lg:mx-0">
              Every aspect of your marketing and advertising should <span class="font-bold text-slate-900">work together</span> to bring you the <span class="font-bold text-slate-900">best</span> return on investment.
            </p>
          </div>
        </Motion>
      </div>
    </div>

    <!-- Carousel - full width, light blue background -->
    <div
      class="relative w-full bg-[#f8fbfc] py-16 sm:py-24 overflow-hidden cursor-pointer select-none"
      @click="togglePlay"
    >
      <div
        class="relative"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <ul
          ref="listRef"
          class="flex overflow-x-hidden sm:overflow-x-auto will-change-scroll-position px-4 sm:pl-[10vw] sm:pr-[10vw]"
          style="scrollbar-width: none; -ms-overflow-style: none; touch-action: pan-y; scroll-snap-type: x mandatory; gap: 2rem;"
        >
          <li
            v-for="(item, index) in displayItems"
            :key="`${item.key}-${index}`"
            class="flex-shrink-0 w-full sm:w-[80vw]"
            style="scroll-snap-align: center;"
          >
            <div class="flex flex-col lg:flex-row h-auto lg:h-[500px] rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm transition-shadow duration-300 hover:shadow-md">
               
               <!-- Content - top on mobile, left on desktop -->
                <div class="relative z-10 flex flex-col w-full lg:w-1/2 p-8 sm:p-12 lg:p-16 justify-center">
                 <div class="flex items-center gap-2 mb-6">
                    <div class="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                      <svg v-if="item.key === 'ranking'" viewBox="0 0 24 24" class="w-3 h-3 fill-current"><path d="M0 21.579L8.067 2.42h3.227l8.067 19.16h-4.84l-1.412-4.235h-4.84l1.008-2.824h3.025l-2.017-5.849h-0.807l-4.437 12.908H0ZM19.16 16.739V2.42h4.84v19.16h-2.824l-2.017-4.84Z"></path></svg>
                      <svg v-else-if="item.key === 'chat'" viewBox="0 0 24 24" class="w-3 h-3 fill-current"><path d="M20.487 3.518C18.24 1.271 15.186 0.005 12 0.005C8.814 0.005 5.76 1.271 3.513 3.518C1.266 5.765 0 8.819 0 12.005C-0.011 14.852 1.003 17.612 2.847 19.772L0.294 22.336C0.207 22.422 0.13 22.532 0.077 22.652C0.022 22.772 0 22.903 0 23.022C0 23.143 0.022 23.285 0.077 23.394C0.13 23.514 0.197 23.623 0.294 23.711C0.383 23.798 0.49 23.875 0.61 23.918C0.731 23.962 0.851 23.995 0.982 23.995H12C15.186 23.995 18.24 22.729 20.487 20.482C22.734 18.234 24 15.179 24 11.994C24 8.808 22.734 5.755 20.487 3.508V3.518ZM12.066 4.391L13.102 4.871L12.066 7.914L11.029 4.871L12.066 4.391ZM8.356 18.408L5.466 17.426L4.767 14.699L6.579 14.111L10.723 17.045H7.822L8.356 18.408ZM12.066 15.583L11.313 16.728L8.226 14.546L8.27 14.514C9.84 13.478 10.996 11.939 11.553 10.151L12.066 8.502L12.567 10.128C13.124 11.939 14.313 13.499 15.906 14.536L12.819 16.718L12.066 15.572V15.583ZM18.676 17.416L15.786 18.398L16.32 17.034H13.419L17.563 14.099L19.374 14.688L18.676 17.416Z"></path></svg>
                      <svg v-else viewBox="0 0 24 24" class="w-3 h-3 fill-current"><circle cx="12" cy="12" r="10"></circle></svg>
                    </div>
                    <span class="text-xs font-semibold tracking-wide uppercase text-slate-500">
                      {{ item.tag }}
                    </span>
                 </div>
                 <h3 class="font-display text-2xl sm:text-3xl lg:text-4xl text-slate-900 mb-4 leading-tight">
                   {{ item.title }}
                 </h3>
                 <p class="text-slate-600 text-base lg:text-lg leading-relaxed mb-8 max-w-md">
                   {{ item.desc }}
                 </p>
                 <a
                   :href="`/marketing-solutions/${item.key}/`"
                   class="inline-flex items-center justify-center px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors"
                   @click.stop
                 >
                   Learn More
                 </a>
                </div>
               
               <!-- Image - bottom on mobile, flush right on desktop -->
                <div class="relative w-full aspect-square lg:h-auto lg:w-1/2">
                 <img
                   :src="item.image"
                   :alt="item.tag"
                   class="w-full h-full object-cover"
                   loading="lazy"
                 />
                </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- Controls -->
      <div class="relative z-30 mt-12 flex items-center justify-center gap-6">
        <button
          type="button"
          class="w-12 h-12 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
          :disabled="cooldown"
          @click.stop="navigateSlide(-1)"
        >
          <ChevronLeft class="w-5 h-5" />
        </button>
 
        <button
          type="button"
          class="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-all duration-300 shadow-sm"
          @click.stop="togglePlay"
        >
          <Pause v-if="playing" class="w-4 h-4" />
          <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg>
        </button>
 
        <button
          type="button"
          class="w-12 h-12 rounded-full flex items-center justify-center border border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
          :disabled="cooldown"
          @click.stop="navigateSlide(1)"
        >
          <ChevronRight class="w-5 h-5" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
ul::-webkit-scrollbar {
  display: none;
}
</style>
