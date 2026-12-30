import { createContext, useCallback, useContext } from 'react'

/** Caixa sobre a janela atual onde o TDesign monta menus, dicas e diálogos, com o mesmo tema do quadro. */
export const PortalContext = createContext<HTMLElement | null>(null)

/** Para os plugins (MessagePlugin, DialogPlugin…), que não leem o `attach` do ConfigProvider. */
export function usePortal() {
  const portal = useContext(PortalContext)
  return useCallback(() => portal ?? document.body, [portal])
}

/** Atributo que o CSS do TDesign usa para escolher o tema. */
export const themeMode = (dark: boolean) => ({ 'theme-mode': dark ? 'dark' : 'light' })
