export type CookieConsentChoice = 'all' | 'necessary' | null

export const COOKIE_CONSENT_KEY = 'pcs_cookie_consent'

export const useCookieConsent = () => {
  const consentCookie = useCookie<CookieConsentChoice>(COOKIE_CONSENT_KEY, {
    maxAge: 60 * 60 * 24 * 180, // 180 days
    sameSite: 'lax',
    path: '/',
    default: () => null
  })

  const consentState = useState<CookieConsentChoice>('pcs_cookie_consent_state', () => consentCookie.value ?? null)
  const isPreferencesOpen = useState<boolean>('pcs_cookie_preferences_open', () => false)
  const isDetailsOpen = useState<boolean>('pcs_cookie_details_open', () => false)

  if (consentCookie.value && consentState.value !== consentCookie.value) {
    consentState.value = consentCookie.value
  }

  // Synchronize with localStorage only after client mount (or on client) without mutating SSR hydration state
  if (import.meta.client) {
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY) as CookieConsentChoice
      const activeChoice = consentCookie.value || consentState.value || ((stored === 'all' || stored === 'necessary') ? stored : null)
      if (activeChoice === 'all' || activeChoice === 'necessary') {
        if (consentCookie.value !== activeChoice) {
          consentCookie.value = activeChoice
        }
        if (consentState.value !== activeChoice) {
          consentState.value = activeChoice
        }
        if (stored !== activeChoice) {
          window.localStorage.setItem(COOKIE_CONSENT_KEY, activeChoice)
        }
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }

  const hasDecided = computed(() => consentState.value === 'all' || consentState.value === 'necessary')
  const hasAnalyticsConsent = computed(() => consentState.value === 'all')
  const shouldShowBanner = computed(() => !hasDecided.value || isPreferencesOpen.value)

  const setConsent = (choice: 'all' | 'necessary') => {
    consentCookie.value = choice
    consentState.value = choice
    isPreferencesOpen.value = false
    isDetailsOpen.value = false
    if (import.meta.client) {
      try {
        window.localStorage.setItem(COOKIE_CONSENT_KEY, choice)
      } catch {
        // Ignore storage errors
      }
    }
  }

  const acceptAll = () => setConsent('all')
  const acceptNecessaryOnly = () => setConsent('necessary')
  const openPreferences = () => {
    isPreferencesOpen.value = true
    isDetailsOpen.value = true
  }
  const closePreferences = () => {
    isPreferencesOpen.value = false
    isDetailsOpen.value = false
  }

  return {
    consent: consentState,
    hasDecided,
    hasAnalyticsConsent,
    shouldShowBanner,
    isPreferencesOpen,
    isDetailsOpen,
    acceptAll,
    acceptNecessaryOnly,
    openPreferences,
    closePreferences
  }
}
