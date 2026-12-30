import { createThemeBuilder } from '@talxis/frontend'

export const LIGHT_THEME = createThemeBuilder({ colors: { primary: '#a8480f', background: '#ffffff', text: '#2b2522' } }).getTheme()
export const DARK_THEME = createThemeBuilder({ colors: { primary: '#f08a4b', background: '#211f1d', text: '#f5f1ee' } }).getTheme()
