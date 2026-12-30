import { g10, g90, g100, white } from '@carbon/themes'

export const themes = { white, g10, g90, g100 }
export type ThemeName = keyof typeof themes
export const themeNames = Object.keys(themes) as ThemeName[]

export const value = (theme: ThemeName, token: string) => String((themes[theme] as unknown as Record<string, unknown>)[token])

/** `layer01` vira `layer-01`, como no Sass e nas variáveis CSS. */
export const kebab = (token: string) => token.replace(/([A-Z])/g, '-$1').replace(/(\d\d)$/, '-$1').toLowerCase()
