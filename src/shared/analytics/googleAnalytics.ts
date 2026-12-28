declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

export function initGoogleAnalytics(): void {
  if (!MEASUREMENT_ID) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments) // eslint-disable-line prefer-rest-params
  }
  window.gtag('js', new Date())
  window.gtag('config', MEASUREMENT_ID)
  trackPlayStoreClicks()
}

/** Sends `play_store_click` for every tap on a Google Play link. Mark it as a key event in Google Analytics. */
function trackPlayStoreClicks(): void {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest?.('a[href^="https://play.google.com/"]')
    if (!link) return

    const area = link.closest('header, footer, section')
    const linkLocation = area?.id || (area && area.tagName !== 'SECTION' ? area.tagName.toLowerCase() : 'hero')
    window.gtag('event', 'play_store_click', { link_location: linkLocation })
  })
}
