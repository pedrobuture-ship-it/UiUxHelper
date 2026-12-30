import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import '@astryxdesign/theme-neutral/fonts.css'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import { LayerProvider } from '@astryxdesign/core/Layer'
import { Theme } from '@astryxdesign/core/theme'
import ptBR from '@astryxdesign/core/locales/pt-BR.generated.js'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import type { ReactNode } from 'react'
import './astryx.css'

const messages = { 'pt-BR': ptBR }

/** Tema, textos internos em português e camada de avisos do Astryx, só dentro do quadro .ax. */
export default function AstryxFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  return (
    <div className="ax">
      <Theme theme={neutralTheme} mode={dark ? 'dark' : 'light'}>
        <InternationalizationProvider locale="pt-BR" messages={messages}>
          <LayerProvider>
            <div className="stage-frame">{children}</div>
          </LayerProvider>
        </InternationalizationProvider>
      </Theme>
    </div>
  )
}
