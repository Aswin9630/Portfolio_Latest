import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      data-theme-choice={theme}
    >
      <span className="theme-toggle__icon theme-toggle__icon--sun"><Sun aria-hidden="true" /></span>
      <span className="theme-toggle__icon theme-toggle__icon--moon"><Moon aria-hidden="true" /></span>
      <span className="theme-toggle__thumb" aria-hidden="true" />
    </button>
  )
}
