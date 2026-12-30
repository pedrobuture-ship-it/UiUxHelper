// Pacote oficial da Adobe (OFL-1.1), com os arquivos sem modificação.
import 'source-sans/source-sans-3VF.css'
import { Provider } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useMemo, useState, type ReactNode } from 'react'
import { UNSAFE_PortalProvider } from 'react-aria/PortalProvider'
import { createPortal } from 'react-dom'
import { useOverlayHost } from '../overlay'
import { SpectrumContext } from './context'
import './spectrum.css'

/** Texto do quadro e os nomes que os blocos comuns (systems/page.tsx) usam, apontando para os tokens do Spectrum. */
const stage = style({
  font: 'body-sm',
  color: 'body',
  '--colorNeutralBackground1': { type: 'backgroundColor', value: 'layer-2' },
  '--colorNeutralBackground1Hover': { type: 'backgroundColor', value: 'gray-100' },
  '--colorNeutralBackground2': { type: 'backgroundColor', value: 'layer-1' },
  '--colorNeutralBackground3': { type: 'backgroundColor', value: 'gray-200' },
  '--colorNeutralStroke1': { type: 'borderColor', value: 'gray-400' },
  '--colorNeutralStroke2': { type: 'borderColor', value: 'gray-300' },
  '--colorBrandBackground': { type: 'backgroundColor', value: 'accent' },
  '--colorNeutralForegroundOnBrand': { type: 'color', value: 'white' },
  '--colorBrandForegroundLink': { type: 'color', value: 'accent' },
  '--colorStrokeFocus2': { type: 'outlineColor', value: 'focus-ring' },
})

/** O site navega pelo endereço (#/…): um link de demonstração clicado não pode trocar a tela. */
const router = { navigate: () => {} }

export default function SpectrumFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const scheme = dark ? 'dark' : 'light'
  const host = useOverlayHost()
  // Menus, dicas, diálogos e avisos são montados sobre a janela, e não no body.
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  const getContainer = useMemo(() => (portal ? () => portal : null), [portal])

  return (
    <SpectrumContext.Provider value={dark}>
      <Provider colorScheme={scheme} locale="pt-BR" background="base" router={router} UNSAFE_className="sp">
        <UNSAFE_PortalProvider getContainer={getContainer}>
          <div className={`stage-frame ${stage}`}>{children}</div>
        </UNSAFE_PortalProvider>
        {host &&
          createPortal(
            <Provider colorScheme={scheme} locale="pt-BR" router={router} UNSAFE_className="sp sp-portal">
              <div ref={setPortal} />
            </Provider>,
            host,
          )}
      </Provider>
    </SpectrumContext.Provider>
  )
}
