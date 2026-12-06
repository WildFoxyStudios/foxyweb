export type Theme = 'dark' | 'light'

export const themeCookie = 'wildfoxy_theme'

export function getTheme(value?: string): Theme {
  return value === 'light' ? 'light' : 'dark'
}
