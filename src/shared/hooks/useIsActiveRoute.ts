// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useRouter } from 'next/router'

// Single source of truth for "is this nav item the current page" - computed once here instead of
// re-derived independently per component, unlike `main`'s duplicated `effectivePage` computation.
export const useIsActiveRoute = (href: string) => {
  const router = useRouter()
  return router.pathname === href
}
