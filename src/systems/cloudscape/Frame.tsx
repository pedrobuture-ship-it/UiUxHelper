import '@cloudscape-design/global-styles/index.css'
import Box from '@cloudscape-design/components/box'
import { I18nProvider } from '@cloudscape-design/components/i18n'
import messages from '@cloudscape-design/components/i18n/messages/all.pt-BR'
import * as t from '@cloudscape-design/design-tokens'
import type { CSSProperties, ReactNode } from 'react'
import { CloudscapeContext, themeClass } from './context'
import './cloudscape.css'

/** Nomes que os blocos comuns (systems/page.tsx) usam, apontando para os tokens do Cloudscape. */
const aliases = {
  '--colorNeutralBackground1': t.colorBackgroundContainerContent,
  '--colorNeutralBackground1Hover': t.colorBackgroundDropdownItemHover,
  '--colorNeutralBackground2': t.colorBackgroundContainerContent,
  '--colorNeutralBackground3': t.colorBorderDividerDefault,
  '--colorNeutralStroke1': t.colorBorderInputDefault,
  '--colorNeutralStroke2': t.colorBorderDividerDefault,
  '--colorBrandBackground': t.colorBackgroundButtonPrimaryDefault,
  '--colorNeutralForegroundOnBrand': t.colorTextButtonPrimaryDefault,
  '--colorBrandForegroundLink': t.colorTextLinkDefault,
  '--colorStrokeFocus2': t.colorBorderItemFocused,
  '--durationSlow': t.motionDurationExpressive,
  '--curveDecelerateMid': t.motionEasingResponsive,
}

const style = {
  background: t.colorBackgroundLayoutMain,
  color: t.colorTextBodyDefault,
  fontFamily: t.fontFamilyBase,
  fontSize: t.fontSizeBodyM,
  lineHeight: t.lineHeightBodyM,
  ...aliases,
} as CSSProperties

export default function CloudscapeFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  return (
    <CloudscapeContext.Provider value={dark}>
      <div className={themeClass(dark)}>
        <I18nProvider locale="pt-BR" messages={[messages]}>
          {/* O tema (as variáveis dos tokens) só vem junto de um componente, e uma página pode não usar nenhum. */}
          <Box display="none" />
          <div className="stage-frame" style={style}>
            {children}
          </div>
        </I18nProvider>
      </div>
    </CloudscapeContext.Provider>
  )
}
