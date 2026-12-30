import { createContext, useContext, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayHost } from '../overlay'

/** Tema do preview, para o que é montado fora do quadro. */
export const CloudscapeContext = createContext(true)

export const useDark = () => useContext(CloudscapeContext)

/** `.cs` recebe o CSS global da biblioteca; `awsui-dark-mode` é a classe que o próprio Cloudscape usa. */
export const themeClass = (dark: boolean) => (dark ? 'cs awsui-dark-mode' : 'cs')

/** Monta o que cobre a tela sobre a janela atual, no tema do preview. */
export function Overlay({ children }: { children: ReactNode }) {
  const host = useOverlayHost()
  const dark = useDark()
  return host && createPortal(<div className={`${themeClass(dark)} cs-portal`}>{children}</div>, host)
}

/**
 * O Modal do Cloudscape se pendura no body; `modalRoot` o leva para dentro da janela. Devolve o elemento e o
 * nó que o cria: desenhe o nó junto do Modal.
 */
export function useModalRoot() {
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const node = (
    <Overlay>
      <div ref={setRoot} />
    </Overlay>
  )
  return [root ?? undefined, node] as const
}

/**
 * Para componentes que abrem o próprio modal (preferências de coleção): criam o destino dentro da janela e o
 * removem ao fechar.
 */
export function useModalRootLoader() {
  const host = useOverlayHost()
  const dark = useDark()
  return {
    getModalRoot: () => {
      const element = document.createElement('div')
      element.className = `${themeClass(dark)} cs-portal`
      ;(host ?? document.body).appendChild(element)
      return Promise.resolve(element)
    },
    removeModalRoot: (element: HTMLElement | null) => element?.remove(),
  }
}
