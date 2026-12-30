// Ajuda as páginas a mostrar o valor atual de um token, lendo o CSS dos primitivos.
import { useLayoutEffect, useRef, useState, type DependencyList } from 'react'

const hex = (color: string) => {
  const [r, g, b, a = 1] = color.match(/[\d.]+/g)?.map(Number) ?? []
  if (r === undefined || !color.startsWith('rgb')) return color
  const byte = (n: number) => Math.round(n).toString(16).padStart(2, '0')
  return `#${byte(r)}${byte(g)}${byte(b)}${a < 1 ? byte(a * 255) : ''}`
}

/** Liga o ref a um elemento e devolve a propriedade CSS calculada nele. */
export function useComputed<T extends HTMLElement>(property: string, deps: DependencyList = []) {
  const ref = useRef<T>(null)
  const [value, setValue] = useState('')
  useLayoutEffect(() => {
    if (ref.current) setValue(hex(getComputedStyle(ref.current).getPropertyValue(property).trim()))
  }, [property, ...deps])
  return [ref, value] as const
}

export const themes = {
  light: 'Claro',
  dark: 'Escuro',
  dark_dimmed: 'Escuro suave',
  light_high_contrast: 'Claro alto contraste',
  dark_high_contrast: 'Escuro alto contraste',
}
export type ThemeName = keyof typeof themes

export const themeAttributes = (theme: ThemeName) => ({
  'data-color-mode': theme.startsWith('light') ? 'light' : 'dark',
  'data-light-theme': theme,
  'data-dark-theme': theme,
})
