import { createContext } from 'react'
import type { Theme } from '../types/portfolio.types'

export interface ThemeContextValue {
  theme: Theme
  /** Compatibility no-op while theme-aware consumers are migrated. */
  setTheme: (theme: Theme) => void
  /** Compatibility no-op; the portfolio now has a permanent light appearance. */
  toggleTheme: () => void
}

export const LIGHT_THEME: Theme = 'light'
export const ThemeContext = createContext<ThemeContextValue | null>(null)
