import { useEffect } from 'react'

import { useLocation } from 'react-router'

import { OFFICIAL_ORIGIN } from '@/config/site'

function PublicMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const canonical = document.querySelector('link[rel="canonical"]')
    const openGraphUrl = document.querySelector('meta[property="og:url"]')
    const url = new URL(pathname, OFFICIAL_ORIGIN).href
    canonical?.setAttribute('href', url)
    openGraphUrl?.setAttribute('content', url)

    // Private workspace routes must not become public canonical URLs.
    return () => {
      canonical?.setAttribute('href', OFFICIAL_ORIGIN + '/')
      openGraphUrl?.setAttribute('content', OFFICIAL_ORIGIN + '/')
    }
  }, [pathname])

  return null
}

export default PublicMetadata
