import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { titleForPath } from '../lib/pages'
import { settings } from '../lib/settings'

export default function DocumentTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = titleForPath(pathname, settings.siteName)
  }, [pathname])

  return null
}
