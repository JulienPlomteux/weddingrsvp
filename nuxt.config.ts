// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-03-20',
  future: { compatibilityVersion: 4 },
  devtools: { enabled: true },

  // ── Site metadata ────────────────────────────────────────────────────────
  site: {
    url: 'https://weddingrsvp.com',
    name: 'Wedding RSVP',
    description: 'Confirmez votre présence à notre mariage.',
    defaultLocale: 'fr',
  },

  // ── Global CSS ───────────────────────────────────────────────────────────
  css: ['~/assets/css/main.css'],

  // ── Modules ──────────────────────────────────────────────────────────────
  modules: [
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxtjs/sitemap',
    'nuxt-og-image',
    'nuxt-schema-org',
    '@nuxt/scripts',
    '@nuxt/fonts',
    '@nuxt/image',
  ],

  components: [
    { path: '~/components', pathPrefix: false },
  ],

  // ── Image optimisation (@nuxt/image) ─────────────────────────────────────
  image: {
    quality: 80,
    format: ['webp'],
  },

  // ── i18n ─────────────────────────────────────────────────────────────────
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'fr',
    locales: [
      {
        code: 'fr',
        iso: 'fr-CA',
        name: 'Français',
        files: [
          'fr/common.json',
          'fr/nav.json',
          'fr/footer.json',
          'fr/homepage.json',
        ],
      },
      {
        code: 'en',
        iso: 'en-CA',
        name: 'English',
        files: [
          'en/common.json',
          'en/nav.json',
          'en/footer.json',
          'en/homepage.json',
        ],
      },
    ],
    langDir: 'locales',
    vueI18n: './i18n.config.ts',
    lazy: true,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'fr',
      alwaysRedirect: false,
    },
    bundle: {
      optimizeTranslationDirective: false,
      strictMessage: false,
    },
  },

  // ── OG Image ─────────────────────────────────────────────────────────────
  ogImage: { zeroRuntime: true },

  // ── Runtime config ───────────────────────────────────────────────────────
  runtimeConfig: {
    // Server-only — set via environment variables or .env
    smtpHost:     process.env.SMTP_HOST     || '',
    smtpPort:     process.env.SMTP_PORT     || '587',
    smtpSecure:   process.env.SMTP_SECURE   || 'false',
    smtpUser:     process.env.SMTP_USER     || '',
    smtpPassword: process.env.SMTP_PASSWORD || '',
    smtpFrom:     process.env.SMTP_FROM     || '',
    smtpTo:       process.env.SMTP_TO       || '',
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL || '',
    },
  },

  // ── App head defaults ────────────────────────────────────────────────────
  app: {
    head: {
      title: 'Wedding RSVP — Confirmez votre présence',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'description', content: 'Confirmez votre présence à notre mariage et partagez vos détails.' },
      ],
      link: [
        { rel: 'icon', type: 'image/avif', href: '/logo.avif' },
      ],
      script: [
        {
          children: `(function(){try{var c=document.cookie.split(';').find(function(s){return s.trim().startsWith('theme=')});var t=c?c.split('=')[1].trim():localStorage.getItem('theme')||'light';if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})()`,
          tagPosition: 'head',
        },
      ],
    },
  },

  // ── Fonts (@nuxt/fonts — self-hosted, replaces Google Fonts CDN) ─────────
  fonts: {
    families: [
      { name: 'Fraunces', weights: [400, 500, 600, 700] },
      { name: 'Inter', weights: [400, 500, 600, 700, 800] },
    ],
  },

  // ── Sitemap ───────────────────────────────────────────────────────────────
  sitemap: {
    autoI18n: false,
    autoLastmod: true,
    sources: ['/api/__sitemap__/urls'],
  },

  // ── Server-side rendering ──────────────────────────────────────────────
  ssr: true,

  // ── Vite options ──────────────────────────────────────────────────────
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'axios',
        '@unhead/schema-org/vue',
        'clsx',
        'tailwind-merge',
        '@vueuse/core',
        'motion-v',
      ],
    },
    define: {
      'process.env.DEBUG': false,
    },
  },
})
