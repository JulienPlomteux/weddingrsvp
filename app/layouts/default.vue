<template>
  <div class="min-h-screen flex flex-col bg-em-chalk dark:bg-em-coal
              text-em-coal dark:text-em-chalk transition-colors duration-300">
    <Navbar />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>
