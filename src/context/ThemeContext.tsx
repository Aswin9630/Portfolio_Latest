import {
  useCallback,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react'
import { LIGHT_THEME, ThemeContext } from './theme-context'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const setTheme = useCallback(() => {}, [])
  const toggleTheme = useCallback(() => {}, [])

  useEffect(() => {
    document.documentElement.dataset.theme = LIGHT_THEME
    document.documentElement.style.colorScheme = LIGHT_THEME
  }, [])

  const value = useMemo(
    () => ({ theme: LIGHT_THEME, setTheme, toggleTheme }),
    [setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
