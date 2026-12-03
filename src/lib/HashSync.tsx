import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { pathFromHash } from './routes'

export default function HashSync() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const want = pathname === '/' ? '' : pathname.slice(1)
    if (location.hash.slice(1) !== want && !(want === '' && location.hash === '#home')) {
      try { history.replaceState(null, '', `#${want || 'home'}`) } catch { /* sandboxed frame */ }
    }
  }, [pathname])

  useEffect(() => {
    const onHash = () => {
      if (location.hash === '#main') return
      navigate(pathFromHash(location.hash))
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [navigate])

  return null
}
