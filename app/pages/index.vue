<script setup lang="ts">
const { t, locale } = useI18n()

useHead({
  title: t('meta.title'),
  meta: [
    { name: 'description', content: t('meta.description') },
  ],
  htmlAttrs: { lang: locale.value },
})
</script>

<template>
  <div>
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <HowItWorksSection />
    <ServicesSection />
    <SolutionsCarouselSection />
    <WorkSection />
    <ClientsResultsSection />
    <FaqSection />
    <CTASection />
  </div>
</template>
