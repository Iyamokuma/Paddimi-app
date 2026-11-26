import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * React Router keeps the old scroll position between routes. This resets to
 * the top on navigation, or scrolls to `#hash` targets (e.g. /#download)
 * once the new route has rendered.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
