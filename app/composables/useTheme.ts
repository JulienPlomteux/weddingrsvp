export const useTheme = () => {
  const isDark = useState<boolean>('theme:dark', () => false)

  const apply = (dark: boolean) => {
    isDark.value = dark
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', dark)
      localStorage.setItem('theme', dark ? 'dark' : 'light')
      document.cookie = `theme=${dark ? 'dark' : 'light'};path=/;max-age=31536000;SameSite=Lax`
    }
  }

  const toggle = () => apply(!isDark.value)

  const init = () => {
    if (import.meta.client) {
      const stored = localStorage.getItem('theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      const dark = stored ? stored === 'dark' : prefersDark
      apply(dark)
    } else {
      // SSR: read from cookie
      const cookie = useCookie<string>('theme')
      isDark.value = cookie.value === 'dark'
    }
  }

  return { isDark, toggle, init, apply }
}
