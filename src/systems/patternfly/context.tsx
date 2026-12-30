import { createContext, useCallback, useContext } from 'react'

/** Caixa sobre a janela atual, com o CSS e o tema do quadro, onde o que é sobreposto deve ser montado. */
export const PortalContext = createContext<HTMLElement | null>(null)

/** Tema do quadro, para o que não segue a classe (o editor de código). */
export const DarkContext = createContext(true)

/** Classes do quadro. O tema escuro é o do próprio PatternFly. */
export const themeClass = (dark: boolean) => (dark ? 'ptf pf-v6-theme-dark' : 'ptf')

/**
 * Valor para `appendTo` de menus, dicas, diálogos e avisos. Sem ele o PatternFly os pendura no body, onde o
 * CSS desta pasta não vale.
 */
export function useAppendTo() {
  const portal = useContext(PortalContext)
  return useCallback(() => portal ?? document.body, [portal])
}
