import { useTheme } from '../context/ThemeContext'

export function useThemeAsset<T>(assets: { dark: T; light: T }): T {
  const { theme } = useTheme()
  return assets[theme]
}
