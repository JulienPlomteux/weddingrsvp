<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const { tm, rt } = useI18n()
const openIndex = ref<number | null>(0)
const itemRefs = ref<HTMLElement[]>([])
const visibleItems = ref(new Set<number>())

const items = computed(() => {
  const list = tm('faq.items') as Array<{ q: string; a: string }>
  return Array.isArray(list)
    ? list.map(it => ({ q: rt(it.q), a: rt(it.a) }))
    : []
})

const toggle = (i: number) => {
  openIndex.value = openIndex.value === i ? null : i
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = itemRefs.value.indexOf(e.target as HTMLElement)
        if (idx !== -1) {
          visibleItems.value = new Set([...visibleItems.value, idx])
        }
        observer.unobserve(e.target)
      }
    })
  }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' })

  itemRefs.value.forEach(el => el && observer.observe(el))
})
</script>

<template>
  <section id="faq" class="faq-section bg-mp-paper">
    <div class="max-w-6xl mx-auto px-6 lg:px-12">
      <div class="faq-layout">

        <!-- Left: sticky header -->
        <div class="faq-header-col">
          <span class="inline-block text-xs font-semibold tracking-widest uppercase text-mp-amber-dark mb-6">
            {{ $t('faq.eyebrow') }}
          </span>
          <h2 class="font-display faq-heading">
            {{ $t('faq.title1') }}<br>
            <em class="faq-heading-em">{{ $t('faq.title2') }}</em>
          </h2>
          <p class="faq-sub">{{ $t('faq.sub') }}</p>
        </div>

        <!-- Right: accordion -->
        <div class="faq-items-col">
          <div
            v-for="(item, i) in items"
            :key="i"
            :ref="el => { if (el) itemRefs[i] = el as HTMLElement }"
            class="faq-item"
            :class="{ 'is-open': openIndex === i, 'is-visible': visibleItems.has(i) }"
          >
            <button
              type="button"
              class="faq-question"
              :aria-expanded="openIndex === i"
              @click="toggle(i)"
            >
              <span class="faq-q-num">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="faq-q-text">{{ item.q }}</span>
              <span class="faq-toggle" aria-hidden="true">
                <span class="faq-toggle-bar faq-toggle-h"></span>
                <span class="faq-toggle-bar faq-toggle-v"></span>
              </span>
            </button>
            <div class="faq-answer-wrap">
              <div class="faq-answer">{{ item.a }}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-section { padding: 7rem 0; }

.faq-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
}
@media (min-width: 1024px) {
  .faq-layout {
    grid-template-columns: 22rem 1fr;
    gap: 6rem;
    align-items: start;
  }
}

.faq-header-col {
  position: sticky;
  top: 7rem;
}

.faq-heading {
  font-size: clamp(2.2rem, 4vw, 3.4rem);
  font-weight: 400;
  line-height: 1.06;
  letter-spacing: -0.018em;
  color: var(--color-mp-ink);
  margin-bottom: 1.25rem;
}

.faq-heading-em {
  font-style: italic;
  color: var(--color-mp-amber-dark);
}

.faq-sub {
  font-size: 0.9375rem;
  color: var(--color-mp-ink-soft);
  line-height: 1.75;
  max-width: 22rem;
}

.faq-items-col {
  border-top: 1px solid var(--color-mp-border);
}

.faq-item {
  border-bottom: 1px solid var(--color-mp-border);
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.faq-item.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.5rem 0;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: opacity 0.15s;
}
.faq-question:hover { opacity: 0.78; }

.faq-q-num {
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--color-mp-amber-dark);
  flex-shrink: 0;
  min-width: 1.8rem;
}

.faq-q-text {
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  font-weight: 500;
  color: var(--color-mp-ink);
  line-height: 1.3;
  flex: 1;
  letter-spacing: -0.01em;
}

.faq-toggle {
  position: relative;
  width: 1.4rem;
  height: 1.4rem;
  flex-shrink: 0;
  margin-left: 1rem;
}

.faq-toggle-bar {
  position: absolute;
  background: var(--color-mp-ink);
  border-radius: 2px;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s, background 0.3s;
}

.faq-toggle-h {
  top: 50%;
  left: 0;
  right: 0;
  height: 1.5px;
  transform: translateY(-50%);
}

.faq-toggle-v {
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1.5px;
  transform: translateX(-50%);
}

.faq-item.is-open .faq-toggle-v {
  transform: translateX(-50%) rotate(90deg);
  opacity: 0;
}
.faq-item.is-open .faq-toggle-h {
  background: var(--color-mp-amber-dark);
}
.faq-item.is-open .faq-q-text {
  color: var(--color-mp-amber-dark);
}
.faq-item.is-open .faq-q-num {
  color: var(--color-mp-ink-mute);
}

.faq-answer-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.38s cubic-bezier(0.16, 1, 0.3, 1);
}

.faq-item.is-open .faq-answer-wrap {
  grid-template-rows: 1fr;
}

.faq-answer {
  overflow: hidden;
  font-size: 0.9375rem;
  color: var(--color-mp-ink-soft);
  line-height: 1.82;
  padding-bottom: 0;
  padding-left: calc(1.8rem + 1.25rem);
  transition: padding-bottom 0.38s cubic-bezier(0.16, 1, 0.3, 1);
}

.faq-item.is-open .faq-answer {
  padding-bottom: 1.75rem;
}
</style>
