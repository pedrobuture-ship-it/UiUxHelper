import { App, ConfigProvider, theme } from 'antd'
import ptBR from 'antd/es/locale/pt_BR'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import { useCallback, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayHost } from '../overlay'
import './antd.css'

// Datas em português nos componentes (calendários e seletores usam o Day.js).
dayjs.locale('pt-br')

/** Fundo e texto do tema, e os nomes que os blocos comuns (systems/page.tsx) usam, apontando para os tokens do antd. */
function useSurface(): CSSProperties {
  const { token } = theme.useToken()
  return {
    background: token.colorBgContainer,
    color: token.colorText,
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    lineHeight: token.lineHeight,
    '--colorNeutralBackground1': token.colorBgContainer,
    '--colorNeutralBackground1Hover': token.colorFillTertiary,
    '--colorNeutralBackground2': token.colorFillQuaternary,
    '--colorNeutralBackground3': token.colorFillSecondary,
    '--colorNeutralStroke1': token.colorBorder,
    '--colorNeutralStroke2': token.colorBorderSecondary,
    '--colorBrandBackground': token.colorPrimary,
    '--colorNeutralForegroundOnBrand': token.colorTextLightSolid,
    '--colorBrandForegroundLink': token.colorLink,
    '--colorStrokeFocus2': token.colorPrimaryBorder,
    '--durationSlow': token.motionDurationSlow,
    '--curveDecelerateMid': token.motionEaseOut,
  } as CSSProperties
}

function Surface({ dark, children }: { dark: boolean; children: ReactNode }) {
  return (
    <div className="an" style={{ ...useSurface(), colorScheme: dark ? 'dark' : 'light' }}>
      {children}
    </div>
  )
}

export default function AntdFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const host = useOverlayHost()
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  // Menus, dicas, diálogos e avisos do antd são montados sobre a janela, e não no body.
  const getPopupContainer = useCallback(() => portal ?? document.body, [portal])

  return (
    <ConfigProvider locale={ptBR} theme={{ algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm }} getPopupContainer={getPopupContainer}>
      {/* App dá aos exemplos message, modal e notification com o tema (App.useApp). */}
      <App component={false}>
        <Surface dark={dark}>
          <div className="stage-frame">{children}</div>
        </Surface>
      </App>
      {host && createPortal(<div className="an an-portal" ref={setPortal} />, host)}
    </ConfigProvider>
  )
}
