import type {CSSProperties} from 'react'

type ThemeColors = {
  paper: string
  surface: string
  ink: string
  inkDeep: string
  muted: string
  primary: string
  primaryDark: string
  sage: string
  stone: string
  accent: string
  accentDark: string
  accentLight: string
}

type WebsiteTheme = {
  id: string
  name: string
  description: string
  colors: ThemeColors
}

// Shared by the Studio selector and the server-rendered website.
export const websiteThemes = [
  {
    id: 'heritage', name: 'Heritage', description: 'The original HMART palette: warm ivory, sage and terracotta.',
    colors: {paper: '#f4f0e7', surface: '#fffdf8', ink: '#24312a', inkDeep: '#17221d', muted: '#657068', primary: '#536657', primaryDark: '#34473b', sage: '#cbd3c5', stone: '#ded7c8', accent: '#a85339', accentDark: '#88432f', accentLight: '#eac4b7'},
  },
  {
    id: 'ocean', name: 'Ocean Blue', description: 'Airy blue surfaces with deep navy and ocean blue accents.',
    colors: {paper: '#edf4f8', surface: '#fbfdff', ink: '#203443', inkDeep: '#102432', muted: '#536c7c', primary: '#3b637c', primaryDark: '#20465f', sage: '#c8dce7', stone: '#d8e3eb', accent: '#216c9b', accentDark: '#174e73', accentLight: '#b9ddf3'},
  },
  {
    id: 'forest', name: 'Forest Green', description: 'Fresh cream, botanical greens and a rich emerald accent.',
    colors: {paper: '#f0f4ec', surface: '#fcfef8', ink: '#24372b', inkDeep: '#13291d', muted: '#5c705f', primary: '#486c4f', primaryDark: '#254b34', sage: '#c8dcc5', stone: '#dce4d3', accent: '#2d754e', accentDark: '#205839', accentLight: '#bce1c3'},
  },
  {
    id: 'sandstone', name: 'Sandstone', description: 'Architectural neutrals with sand, walnut and warm bronze.',
    colors: {paper: '#f6f0e5', surface: '#fffdf7', ink: '#3d3327', inkDeep: '#2a2118', muted: '#776957', primary: '#806b4c', primaryDark: '#574730', sage: '#e1d4b9', stone: '#e6dac8', accent: '#956027', accentDark: '#70451b', accentLight: '#efd4a8'},
  },
  {
    id: 'graphite', name: 'Graphite', description: 'Crisp white and cool greys with a confident charcoal accent.',
    colors: {paper: '#f0f2f4', surface: '#ffffff', ink: '#292e35', inkDeep: '#171b21', muted: '#626b76', primary: '#596575', primaryDark: '#343e4c', sage: '#d0d7df', stone: '#dce0e5', accent: '#4d5d73', accentDark: '#354255', accentLight: '#d0ddec'},
  },
  {
    id: 'clay', name: 'Clay & Copper', description: 'Soft plaster and clay with earthy copper details.',
    colors: {paper: '#f7eee8', surface: '#fffaf6', ink: '#442f29', inkDeep: '#2e1e1a', muted: '#7b6259', primary: '#885e4d', primaryDark: '#5c3c31', sage: '#e6cfc2', stone: '#ecdbd0', accent: '#ac4e35', accentDark: '#803824', accentLight: '#f4c9b7'},
  },
  {
    id: 'teal', name: 'Coastal Teal', description: 'Clean sea-glass tones grounded by deep petrol blue.',
    colors: {paper: '#edf6f3', surface: '#fafffd', ink: '#233b38', inkDeep: '#122b29', muted: '#55736c', primary: '#41766f', primaryDark: '#24534f', sage: '#c2dfd6', stone: '#d5e6df', accent: '#237c76', accentDark: '#175b56', accentLight: '#b7e6de'},
  },
  {
    id: 'burgundy', name: 'Burgundy', description: 'Elegant cream and rose with deep wine accents.',
    colors: {paper: '#f6eff0', surface: '#fffbfa', ink: '#402c34', inkDeep: '#2a1922', muted: '#79616c', primary: '#805365', primaryDark: '#573443', sage: '#e0cbd3', stone: '#e9dadd', accent: '#983e59', accentDark: '#712b42', accentLight: '#f0c4d1'},
  },
  {
    id: 'indigo', name: 'Indigo', description: 'Cool pearl surfaces with rich indigo and violet details.',
    colors: {paper: '#f1f0f8', surface: '#fdfcff', ink: '#302e47', inkDeep: '#1d1b31', muted: '#6a6782', primary: '#625e8c', primaryDark: '#413d67', sage: '#d3d0e8', stone: '#e0ddef', accent: '#6254a1', accentDark: '#473b7c', accentLight: '#d9cef5'},
  },
  {
    id: 'olive', name: 'Olive & Gold', description: 'Natural limestone, olive foliage and antique gold.',
    colors: {paper: '#f4f3e8', surface: '#fffef5', ink: '#353a27', inkDeep: '#232819', muted: '#6c7158', primary: '#6a7350', primaryDark: '#485232', sage: '#d7ddbd', stone: '#e3e2cc', accent: '#886b21', accentDark: '#655018', accentLight: '#ebd99f'},
  },
] as const satisfies readonly WebsiteTheme[]

export type WebsiteThemeId = typeof websiteThemes[number]['id']
export const defaultThemeId: WebsiteThemeId = 'heritage'

// Existing documents, unset fields and retired/invalid IDs retain a safe default.
export function getWebsiteTheme(value?: string | null) {
  return websiteThemes.find(theme => theme.id === value) || websiteThemes[0]
}

export function getThemeStyle(theme: WebsiteTheme): CSSProperties & Record<`--${string}`, string> {
  const c = theme.colors
  return {
    '--paper': c.paper, '--surface': c.surface, '--ink': c.ink, '--ink-deep': c.inkDeep,
    '--muted': c.muted, '--green': c.primary, '--green-dark': c.primaryDark,
    '--sage': c.sage, '--stone': c.stone, '--terra': c.accent, '--terra-dark': c.accentDark,
    '--accent-light': c.accentLight,
    '--line': `color-mix(in srgb, ${c.ink} 15%, transparent)`,
    '--shadow': `0 22px 65px color-mix(in srgb, ${c.ink} 12%, transparent)`,
  }
}
