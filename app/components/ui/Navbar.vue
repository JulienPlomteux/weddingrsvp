<script setup lang="ts">
const scrolled = ref(false)
const mobileOpen = ref(false)
const langOpen = ref(false)
const scrollTrackedTab = ref('')

const { t, locale, locales, setLocale } = useI18n()
const localePath = useLocalePath()

const navLinks = computed(() => [
  { key: 'approach', label: t('nav.approach'), href: '#approach', target: 'why' },
  { key: 'services', label: t('nav.services'), href: '#services', target: 'services' },
  { key: 'process',  label: t('nav.process'),  href: '#process',  target: 'process' },
  { key: 'results',  label: t('nav.results'),  href: '#results',  target: 'results' },
  { key: 'faq',      label: t('nav.faq'),      href: '#faq',      target: 'faq' },
])

const availableLocales = computed(() =>
  (locales.value as Array<{ code: string; name: string }>).filter(l => l.code !== locale.value),
)

const switchLocale = async (code: string) => {
  langOpen.value = false
  await setLocale(code as 'fr' | 'en')
}

const updateActiveTabFromScroll = () => {
  if (typeof window === 'undefined') return
  const sections = navLinks.value
    .map(link => {
      const el = document.getElementById(link.target)
      return el ? { key: link.key, top: el.offsetTop } : null
    })
    .filter((s): s is { key: string; top: number } => Boolean(s))
    .sort((a, b) => a.top - b.top)

  if (!sections.length) {
    scrollTrackedTab.value = ''
    return
  }

  const marker = window.scrollY + 140
  let currentKey = sections[0]!.key
  for (const s of sections) {
    if (s.top <= marker) currentKey = s.key
    else break
  }
  scrollTrackedTab.value = currentKey
}

const onScroll = () => {
  scrolled.value = window.scrollY > 12
  updateActiveTabFromScroll()
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', updateActiveTabFromScroll, { passive: true })
  nextTick(() => updateActiveTabFromScroll())
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', updateActiveTabFromScroll)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled
      ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-mp-border'
      : 'bg-white border-b border-transparent'"
  >
    <nav class="container mx-auto px-6 lg:px-12 h-18 py-3 flex items-center justify-between">

      <!-- Logo -->
      <NuxtLink :to="localePath('/')" class="flex items-center shrink-0" aria-label="Wedding RSVP">
        <img src="/logo.avif" alt="Wedding RSVP" class="h-9 w-auto" />
      </NuxtLink>

      <!-- Desktop nav links — fluid sliding indicator -->
      <NavGroup
        v-slot="{ ready, size, position, duration }"
        fluid
        :duration="350"
        :active-key="scrollTrackedTab"
        as="nav"
        class="hidden md:block"
      >
        <div class="relative py-1 px-1.5 rounded-full bg-mp-paper-alt/60 border border-mp-border">
          <div
            v-if="ready"
            :style="{
              width: size,
              transform: `translateX(${position})`,
              transitionDuration: duration,
            }"
            class="mp-nav-indicator"
          />
          <NavList as="ul" class="relative flex items-stretch gap-1">
            <NavItem
              v-for="link in navLinks"
              :key="link.key"
              :item-key="link.key"
              v-slot="{ setActive, isActive }"
              as="li"
            >
              <a
                :href="link.href"
                class="mp-nav-link"
                :class="isActive ? 'mp-nav-link-active' : ''"
                @click="setActive"
              >
                {{ link.label }}
              </a>
            </NavItem>
          </NavList>
        </div>
      </NavGroup>

      <!-- Right side: language + CTA -->
      <div class="flex items-center gap-3">
        <!-- Language switcher -->
        <div class="relative hidden sm:block">
          <button
            class="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium
                   text-mp-ink-soft hover:text-mp-ink hover:bg-mp-paper-alt
                   transition-colors duration-200"
            :aria-label="$t('nav.language')"
            :aria-expanded="langOpen"
            @click="langOpen = !langOpen"
            @blur="setTimeout(() => langOpen = false, 120)"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.75">
              <circle cx="12" cy="12" r="9" /><path stroke-linecap="round" d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
            </svg>
            <span class="uppercase tracking-wider">{{ locale }}</span>
            <svg class="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <Transition
            enter-active-class="transition duration-150"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <ul
              v-if="langOpen"
              class="absolute right-0 mt-2 min-w-[10rem] rounded-xl bg-white border border-mp-border shadow-lg p-1.5"
            >
              <li v-for="l in availableLocales" :key="l.code">
                <button
                  class="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-mp-ink-soft
                         hover:bg-mp-paper-alt hover:text-mp-ink transition-colors"
                  @mousedown.prevent="switchLocale(l.code)"
                >
                  {{ l.name }}
                </button>
              </li>
            </ul>
          </Transition>
        </div>

        <a
          href="#contact"
          class="mp-btn mp-btn-primary hidden md:inline-flex !py-2.5 !px-5 !text-sm"
        >
          {{ $t('nav.cta') }}
        </a>

        <!-- Mobile hamburger -->
        <button
          class="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5
                 rounded-lg hover:bg-mp-paper-alt transition-colors"
          :aria-expanded="mobileOpen"
          :aria-label="$t('nav.menu')"
          @click="mobileOpen = !mobileOpen"
        >
          <span
            class="w-5 h-0.5 bg-mp-ink rounded transition-all duration-300"
            :class="mobileOpen ? 'rotate-45 translate-y-[7px]' : ''"
          />
          <span
            class="w-5 h-0.5 bg-mp-ink rounded transition-all duration-300"
            :class="mobileOpen ? 'opacity-0 scale-x-0' : ''"
          />
          <span
            class="w-5 h-0.5 bg-mp-ink rounded transition-all duration-300"
            :class="mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''"
          />
        </button>
      </div>
    </nav>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="md:hidden px-6 pb-6 pt-2 border-t border-mp-border bg-white"
      >
        <ul class="space-y-1">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="block px-4 py-3 rounded-xl text-sm font-medium text-mp-ink-soft
                     hover:text-mp-ink hover:bg-mp-paper-alt transition-all duration-150"
              @click="mobileOpen = false"
            >
              {{ link.label }}
            </a>
          </li>

          <li class="pt-3 border-t border-mp-border mt-2 flex gap-2 px-4 pb-1">
            <button
              v-for="l in (locales as Array<{code: string; name: string}>)"
              :key="l.code"
              class="flex-1 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors"
              :class="l.code === locale
                ? 'bg-mp-ink text-white'
                : 'bg-mp-paper-alt text-mp-ink-soft hover:text-mp-ink'"
              @click="switchLocale(l.code); mobileOpen = false"
            >
              {{ l.code }}
            </button>
          </li>

          <li class="pt-2 px-4">
            <a
              href="#contact"
              class="mp-btn mp-btn-primary w-full"
              @click="mobileOpen = false"
            >
              {{ $t('nav.cta') }}
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.mp-nav-indicator {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 0;
  border-radius: 9999px;
  background: var(--color-mp-amber-soft);
  box-shadow: 0 1px 0 rgba(255, 170, 7, 0.15) inset;
  transition-property: width, transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
}

.mp-nav-link {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.95rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-mp-ink-soft);
  letter-spacing: -0.005em;
  cursor: pointer;
  transition: color 0.2s ease;
}

.mp-nav-link:hover {
  color: var(--color-mp-ink);
}

.mp-nav-link-active {
  color: var(--color-mp-ink);
}
</style>
