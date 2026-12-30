import '@primer/primitives/dist/css/base/motion/motion.css'
import '@primer/primitives/dist/css/base/size/size.css'
import '@primer/primitives/dist/css/base/size/z-index.css'
import '@primer/primitives/dist/css/base/typography/typography.css'
import '@primer/primitives/dist/css/functional/motion/motion.css'
import '@primer/primitives/dist/css/functional/size/border.css'
import '@primer/primitives/dist/css/functional/size/breakpoints.css'
import '@primer/primitives/dist/css/functional/size/radius.css'
import '@primer/primitives/dist/css/functional/size/size-coarse.css'
import '@primer/primitives/dist/css/functional/size/size-fine.css'
import '@primer/primitives/dist/css/functional/size/size.css'
import '@primer/primitives/dist/css/functional/size/viewport.css'
import '@primer/primitives/dist/css/functional/size/z-index.css'
import '@primer/primitives/dist/css/functional/themes/dark.css'
import '@primer/primitives/dist/css/functional/themes/light.css'
import '@primer/primitives/dist/css/functional/typography/typography.css'
import { BaseStyles, PortalContext, ThemeProvider, registerPortalRoot } from '@primer/react'
import { useId, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { useOverlayHost } from '../overlay'
import './primer.css'

/** Atributos que ligam os temas dos primitivos a um elemento. */
const theme = (dark: boolean) => ({ 'data-color-mode': dark ? 'dark' : 'light', 'data-light-theme': 'light', 'data-dark-theme': 'dark' })

export default function PrimerFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const host = useOverlayHost()
  const name = useId()
  const [local, setLocal] = useState<HTMLElement | null>(null)

  // Destino dos portais (menus, diálogos) desta janela. Precisa estar registrado
  // antes de o primeiro componente renderizar, por isso nasce junto com o estado.
  const [root] = useState(() => {
    const element = document.createElement('div')
    element.className = 'primer-portal'
    registerPortalRoot(element, name)
    return element
  })
  const portal = useMemo(() => ({ portalContainerName: name }), [name])

  useLayoutEffect(() => {
    const parent = host ?? local
    parent?.appendChild(root)
    return () => root.remove()
  }, [host, local, root])

  useLayoutEffect(() => {
    for (const [key, value] of Object.entries(theme(dark))) root.setAttribute(key, value)
  }, [root, dark])

  return (
    <div className="pm" {...theme(dark)}>
      <ThemeProvider colorMode={dark ? 'night' : 'day'} dayScheme="light" nightScheme="dark">
        <PortalContext.Provider value={portal}>
          <BaseStyles>
            <div className="stage-frame primer-theme">{children}</div>
          </BaseStyles>
          <div ref={setLocal} />
        </PortalContext.Provider>
      </ThemeProvider>
    </div>
  )
}
