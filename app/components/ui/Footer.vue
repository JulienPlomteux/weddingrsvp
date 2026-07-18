<script setup lang="ts">
const { tm } = useI18n()

type LinkSection = 'services' | 'company' | 'legal'
const sections: LinkSection[] = ['services', 'company', 'legal']

const linksFor = (section: LinkSection): string[] => {
  const raw = tm(`footer.links.${section}`) as unknown
  return Array.isArray(raw) ? raw.map(String) : []
}
</script>

<template>
  <footer class="bg-mp-navy border-t border-white/5">
    <div class="container mx-auto px-6 lg:px-12 py-16">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-12">

        <!-- Brand -->
        <div class="md:col-span-2">
          <a href="#" class="inline-flex items-center mb-5" aria-label="Wedding RSVP">
            <img
              src="/logo.avif"
              alt="Wedding RSVP"
              class="h-11 w-auto brightness-0 invert opacity-95"
              style="filter: none;"
            />
          </a>
          <p class="text-sm text-white/65 leading-relaxed max-w-xs">
            {{ $t('footer.tagline') }}
          </p>
        </div>

        <!-- Link columns -->
        <div
          v-for="section in sections"
          :key="section"
          class="md:col-span-1"
        >
          <h4 class="text-xs font-semibold tracking-widest uppercase text-white mb-5">
            {{ $t(`footer.sections.${section}`) }}
          </h4>
          <ul class="space-y-3">
            <li v-for="item in linksFor(section)" :key="item">
              <a
                href="#"
                class="text-sm text-white/60 hover:text-mp-amber transition-colors duration-200"
              >
                {{ item }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center
                  justify-between gap-4 text-xs text-white/50">
        <span>© {{ new Date().getFullYear() }} Wedding RSVP. {{ $t('footer.rights') }}</span>
        <span>{{ $t('footer.legal_short') }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Logo on dark — invert to white. The logo is mostly amber on transparent;
   filter brightness/invert makes it crisp white on the navy footer. */
img[alt="Wedding RSVP"] {
  filter: brightness(0) invert(1);
}
</style>
