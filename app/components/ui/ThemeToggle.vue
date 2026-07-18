<script setup lang="ts">
const { isDark, toggle, init } = useTheme()

onMounted(() => {
  init()
})
</script>

<template>
  <button
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    :aria-pressed="isDark"
    class="relative w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer
           transition-all duration-300
           bg-white/10 hover:bg-white/20 dark:bg-white/5 dark:hover:bg-white/10
           border border-white/20 dark:border-white/10
           backdrop-blur-sm"
    @click="toggle"
  >
    <!-- Sun -->
    <svg
      class="theme-toggle-icon theme-toggle-sun absolute w-5 h-5 text-amber-400"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>

    <!-- Moon -->
    <svg
      class="theme-toggle-icon theme-toggle-moon absolute w-5 h-5 text-em-cedar-light"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  </button>
</template>
