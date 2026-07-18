# Agent Profile — Wedding RSVP (weddingrsvp)

Reference project for conventions and patterns: `/home/laffy/projects/odoo/Genienweb`
That project's `CLAUDE.md` is the canonical source for tech-stack rules, folder structure, nuxt.config.ts template, composable templates, Dockerfile, and GTM setup. Follow it exactly unless this file overrides something.

---

## Project Identity

| Key | Value |
|-----|-------|
| Package name | `wedding-rsvp` |
| Site URL | `https://weddingrsvp.com` |
| Site name | `Wedding RSVP` |
| Tagline | Confirmez votre présence à notre mariage |
| Default locale | `fr` (French Canadian) |
| Secondary locale | `en` (English Canadian) |
| Logo | `/public/logo.avif` |

---

## Tech Stack

Identical to Genienweb — see `/home/laffy/projects/odoo/Genienweb/CLAUDE.md` for the full stack reference. Project-specific extras on top:

- **`three` + `three-globe`** — 3D globe component (`Globe3D.vue`)
- **`postprocessing`** — post-processing for Three.js
- **`@types/three`** — type support
- **`satori` + `@resvg/resvg-js`** — available for OG image generation if needed

---

## nuxt.config.ts (current)

```typescript
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-03-20',
  future: { compatibilityVersion: 4 },
  devtools: { enabled: true },

  site: {
    url: 'https://weddingrsvp.com',
    name: 'Wedding RSVP',
    description: 'Confirmez votre présence à notre mariage.',
    defaultLocale: 'fr',
  },

  css: ['~/assets/css/main.css'],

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

  image: {
    quality: 80,
    format: ['webp'],
  },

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

  ogImage: { zeroRuntime: true },

  runtimeConfig: {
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
          // Inline dark-mode guard — reads cookie or localStorage before first paint
          children: `(function(){try{var c=document.cookie.split(';').find(function(s){return s.trim().startsWith('theme=')});var t=c?c.split('=')[1].trim():localStorage.getItem('theme')||'light';if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})()`,
          tagPosition: 'head',
        },
      ],
    },
  },

  fonts: {
    families: [
      { name: 'Fraunces', weights: [400, 500, 600, 700] },
      { name: 'Inter', weights: [400, 500, 600, 700, 800] },
    ],
  },

  sitemap: {
    autoI18n: false,
    autoLastmod: true,
    sources: ['/api/__sitemap__/urls'],
  },

  ssr: true,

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
```

**Remaining differences from Genienweb template:**
- `css` path is `~/assets/css/main.css` (not `~/assets/style.css`)
- Dark-mode inline script guard in `app.head.script` (Genienweb does not have dark mode)
- `components` override with `pathPrefix: false`
- Logo is `.avif` (not `.webp`)

---

## Folder Structure

```
weddingrsvp/
├── app/
│   ├── app.vue
│   ├── assets/
│   │   └── css/
│   │       └── main.css          ← design tokens + global utilities
│   ├── components/
│   │   ├── ui/                   ← nav, footer, theme toggle, Globe3D
│   │   │   ├── Footer.vue
│   │   │   ├── Navbar.vue
│   │   │   ├── NavGroup.vue
│   │   │   ├── NavItem.vue
│   │   │   ├── NavList.vue
│   │   │   ├── ThemeToggle.vue
│   │   │   └── github-globe/globe.json
│   │   └── views/                ← homepage sections
│   │       ├── HeroSection.vue
│   │       ├── ProblemSection.vue
│   │       ├── SolutionSection.vue
│   │       ├── HowItWorksSection.vue
│   │       ├── ServicesSection.vue
│   │       ├── WorkSection.vue
│   │       ├── ClientsResultsSection.vue
│   │       ├── FaqSection.vue
│   │       ├── CTASection.vue
│   │       └── Globe3D.vue
│   ├── composables/
│   │   └── useTheme.ts
│   ├── layouts/
│   │   └── default.vue
│   └── pages/
│       └── index.vue
├── i18n/
│   └── locales/
│       ├── fr/
│       │   ├── common.json       ← meta
│       │   ├── nav.json          ← nav
│       │   ├── footer.json       ← footer
│       │   └── homepage.json     ← all homepage section strings
│       └── en/
│           ├── common.json
│           ├── nav.json
│           ├── footer.json
│           └── homepage.json
├── i18n.config.ts
├── public/
│   ├── logo.avif
│   ├── backgroundvideo.mp4
│   └── robots.txt
├── nuxt.config.ts
├── tsconfig.json
├── package.json
└── AGENT.md
```

---

## Design Tokens (`assets/css/main.css`)

| Token | Value | Role |
|-------|-------|------|
| `--color-mp-paper` | `#ffffff` | Light background |
| `--color-mp-paper-alt` | `#f7f8fa` | Alternate light surface |
| `--color-mp-ink` | `#0f172a` | Primary text |
| `--color-mp-ink-soft` | `#475569` | Secondary text |
| `--color-mp-ink-mute` | `#94a3b8` | Muted/disabled text |
| `--color-mp-amber` | `#ffaa07` | Brand accent (anchored to logo) |
| `--color-mp-amber-dark` | `#d98c00` | Amber hover state |
| `--color-mp-amber-soft` | `#fff4dc` | Amber tint background |
| `--color-mp-navy` | `#0a1f3a` | Dark section background |
| `--color-mp-navy-soft` | `#14304f` | Dark section alt surface |
| `--color-mp-border` | `#e6e8ec` | Default border |
| `--font-sans` | `Inter` | Body font |
| `--font-display` | `Fraunces` | Heading/display font |

Dark mode uses `.dark` class on `<html>` (toggled by `useTheme.ts` composable + inline head script).

**CSS utilities defined:** `.mp-section`, `.mp-btn`, `.mp-btn-primary`, `.mp-btn-secondary`, `.mp-btn-on-dark`, `.mp-lift`, `.mp-underline`, `.mp-float`, `.mp-float-alt`, `.mp-spin-slow`, `.mp-eyebrow-shine`, `.mp-fade-divider`, `.animate-fade-up`

---

## Homepage Sections (single-page layout)

`app/pages/index.vue` renders sections in this order:
1. `HeroSection`
2. `ProblemSection`
3. `SolutionSection`
4. `HowItWorksSection`
5. `ServicesSection`
6. `WorkSection`
7. `ClientsResultsSection`
8. `FaqSection`
9. `CTASection`

---

## i18n Notes

- Split files per section: `common`, `nav`, `footer`, `homepage` — same pattern as Genienweb
- Locale files live at `i18n/locales/fr/` and `i18n/locales/en/`
- Strategy: `prefix_except_default` — French at `/`, English under `/en`
- Keys are flat (e.g. `$t('hero.badge')`), not nested under a filename namespace
- `i18n.config.ts` at project root (re-export pattern matching Genienweb)
- Add new page: create `fr/[page].json` + `en/[page].json`, register both in `nuxt.config.ts` `files` arrays

---

## Environment Variables

```
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
SMTP_TO=
NUXT_PUBLIC_API_URL=
```

---

## Dev Scripts

```bash
npm run dev          # nuxt dev --port 4345 --host
npm run build        # nuxt build
npm run generate     # nuxt generate
npm run preview      # nuxt preview
npm run test:unit    # vitest
npm run test:e2e     # playwright test
npm run lint         # eslint . --fix
npm run format       # prettier --write app/ i18n/ server/
```
