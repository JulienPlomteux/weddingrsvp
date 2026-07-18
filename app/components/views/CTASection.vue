<script setup lang="ts">
import { Motion } from 'motion-v'

const { tm, rt } = useI18n()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  businessType: '',
})

const submitted = ref(false)
const loading = ref(false)

const businessTypes = computed(() => {
  const raw = tm('cta.business_types') as unknown
  return Array.isArray(raw) ? raw.map(item => rt(item as never)) : []
})

const trustBadges = computed(() => {
  const raw = tm('cta.trust_badges') as unknown
  return Array.isArray(raw) ? raw.map(item => rt(item as never)) : []
})

const handleSubmit = async () => {
  if (!form.name || !form.email) return
  loading.value = true
  await new Promise(r => setTimeout(r, 800))
  submitted.value = true
  loading.value = false
}
</script>

<template>
  <section id="contact" class="mp-section relative bg-mp-paper-alt overflow-hidden">
    <!-- Decorative animated orbs -->
    <div
      class="mp-float pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full opacity-30"
      style="background: radial-gradient(circle, rgba(255,170,7,0.35), transparent 65%);"
      aria-hidden="true"
    />
    <div
      class="mp-float-alt pointer-events-none absolute -bottom-40 -right-20 w-[420px] h-[420px] rounded-full opacity-20"
      style="background: radial-gradient(circle, rgba(255,170,7,0.30), transparent 65%);"
      aria-hidden="true"
    />

    <div class="container mx-auto px-6 lg:px-12 relative">
      <div class="max-w-3xl mx-auto">

        <Motion
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :viewport="{ once: true }"
          :transition="{ duration: 0.5 }"
        >
          <div class="text-center mb-10">
            <span class="mp-eyebrow-shine inline-block text-xs font-semibold tracking-widest uppercase mb-4">
              {{ $t('cta.eyebrow') }}
            </span>
            <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl text-mp-ink mb-5">
              {{ $t('cta.headline_pre') }}
              <span class="italic text-mp-amber">{{ $t('cta.headline_accent') }}</span>
            </h2>
            <p class="text-lg text-mp-ink-soft max-w-xl mx-auto">
              {{ $t('cta.subline') }}
            </p>
            <p class="text-sm text-mp-ink-mute mt-4 max-w-xl mx-auto leading-relaxed">
              {{ $t('cta.lede') }}
            </p>
          </div>
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :viewport="{ once: true }"
          :transition="{ duration: 0.5, delay: 0.1 }"
        >
          <div v-if="!submitted" class="bg-white rounded-3xl border border-mp-border shadow-sm p-7 sm:p-10">
            <form class="space-y-5" @submit.prevent="handleSubmit">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-semibold text-mp-ink-soft uppercase tracking-wider mb-1.5">
                    {{ $t('cta.form.name') }} *
                  </label>
                  <input
                    v-model="form.name"
                    type="text"
                    :placeholder="$t('cta.form.name_placeholder')"
                    required
                    class="w-full px-4 py-3 rounded-xl bg-mp-paper-alt border border-mp-border
                           text-mp-ink placeholder-mp-ink-mute text-sm
                           focus:outline-none focus:border-mp-amber focus:bg-white
                           transition-all duration-200"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-mp-ink-soft uppercase tracking-wider mb-1.5">
                    {{ $t('cta.form.email') }} *
                  </label>
                  <input
                    v-model="form.email"
                    type="email"
                    :placeholder="$t('cta.form.email_placeholder')"
                    required
                    class="w-full px-4 py-3 rounded-xl bg-mp-paper-alt border border-mp-border
                           text-mp-ink placeholder-mp-ink-mute text-sm
                           focus:outline-none focus:border-mp-amber focus:bg-white
                           transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-mp-ink-soft uppercase tracking-wider mb-1.5">
                  {{ $t('cta.form.phone') }}
                </label>
                <input
                  v-model="form.phone"
                  type="tel"
                  :placeholder="$t('cta.form.phone_placeholder')"
                  class="w-full px-4 py-3 rounded-xl bg-mp-paper-alt border border-mp-border
                         text-mp-ink placeholder-mp-ink-mute text-sm
                         focus:outline-none focus:border-mp-amber focus:bg-white
                         transition-all duration-200"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-mp-ink-soft uppercase tracking-wider mb-1.5">
                  {{ $t('cta.form.business') }}
                </label>
                <select
                  v-model="form.businessType"
                  class="w-full px-4 py-3 rounded-xl bg-mp-paper-alt border border-mp-border
                         text-mp-ink text-sm appearance-none
                         focus:outline-none focus:border-mp-amber focus:bg-white
                         transition-all duration-200"
                >
                  <option value="" disabled>{{ $t('cta.form.business_placeholder') }}</option>
                  <option v-for="type in businessTypes" :key="type" :value="type">{{ type }}</option>
                </select>
              </div>

              <button
                type="submit"
                :disabled="loading"
                class="mp-btn mp-btn-primary w-full !py-4 !text-base mt-2
                       disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span v-if="loading" class="w-4 h-4 border-2 border-mp-ink/30 border-t-mp-ink rounded-full animate-spin" />
                <template v-else>
                  {{ $t('cta.form.submit') }}
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.25">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </template>
              </button>
            </form>
          </div>

          <div
            v-else
            class="bg-white rounded-3xl border border-mp-border shadow-sm p-12 text-center success-card"
          >
            <div class="success-badge w-14 h-14 rounded-full bg-mp-amber-soft flex items-center justify-center mx-auto mb-5">
              <svg class="success-check w-7 h-7 text-mp-amber-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="font-display text-2xl text-mp-ink mb-3">{{ $t('cta.success_title') }}</h3>
            <p class="text-mp-ink-soft text-base leading-relaxed">
              {{ $t('cta.success_desc') }}
            </p>
          </div>

          <!-- Trust badges -->
          <div class="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <div
              v-for="badge in trustBadges"
              :key="badge"
              class="flex items-center gap-2 text-xs text-mp-ink-soft font-medium"
            >
              <svg class="w-3.5 h-3.5 text-mp-amber-dark shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
              </svg>
              {{ badge }}
            </div>
          </div>
        </Motion>

      </div>
    </div>
  </section>
</template>

<style scoped>
.success-card {
  animation: success-card-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.success-badge {
  animation: success-badge-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: 0.1s;
  box-shadow: 0 0 0 0 rgba(255, 170, 7, 0.45);
}
.success-card .success-badge {
  animation: success-badge-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both,
             success-ring 2.4s ease-out 0.7s infinite;
}
.success-check {
  stroke-dasharray: 30;
  stroke-dashoffset: 30;
  animation: success-check-draw 0.5s ease-out 0.45s forwards;
}
@keyframes success-card-in {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to   { opacity: 1; transform: translateY(0)   scale(1); }
}
@keyframes success-badge-pop {
  0%   { transform: scale(0.4); opacity: 0; }
  70%  { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); }
}
@keyframes success-check-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes success-ring {
  0%   { box-shadow: 0 0 0 0 rgba(255, 170, 7, 0.45); }
  70%  { box-shadow: 0 0 0 18px rgba(255, 170, 7, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 170, 7, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .success-card,
  .success-badge,
  .success-check { animation: none; stroke-dashoffset: 0; }
}
</style>
