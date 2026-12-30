import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayHost } from '../overlay'

/** Tema atual e a raiz do preview, onde menus e calendários devem ser montados (fora dela o CSS não vale). */
export const CarbonContext = createContext<{ dark: boolean; root: HTMLElement | null }>({ dark: true, root: null })

export const useCarbon = () => useContext(CarbonContext)

export const themeClass = (dark: boolean) => `carbon-theme ${dark ? 'cds--g100' : 'cds--white'}`

/** Monta Modal e afins sobre a janela atual, com o tema do Carbon. */
export function Overlay({ children }: { children: ReactNode }) {
  const host = useOverlayHost()
  const { dark } = useCarbon()
  return (
    host &&
    createPortal(
      <div className="cb">
        <div className={dark ? 'cds--g100' : 'cds--white'}>{children}</div>
      </div>,
      host,
    )
  )
}
