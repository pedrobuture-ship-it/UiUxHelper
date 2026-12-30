import { BaseProvider, DarkTheme, LightTheme } from 'baseui'
import type { CSSProperties, ReactNode } from 'react'
import { Client as Styletron } from 'styletron-engine-atomic'
import { Provider as StyletronProvider } from 'styletron-react'
import './baseweb.css'

// Um motor para todas as janelas; o prefixo evita colisão com as classes do site.
const engine = new Styletron({ prefix: 'bw-' })

export default function BaseWebFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const theme = dark ? DarkTheme : LightTheme
  const { colors, typography } = theme
  // Os blocos das páginas (systems/page.tsx) usam os nomes de variáveis do Fluent.
  const variables = {
    color: colors.contentPrimary,
    background: colors.backgroundPrimary,
    fontFamily: typography.ParagraphMedium.fontFamily,
    colorScheme: dark ? 'dark' : 'light',
    '--colorNeutralStroke1': colors.borderOpaque,
    '--colorNeutralStroke2': colors.borderOpaque,
    '--colorNeutralBackground1': colors.backgroundPrimary,
    '--colorNeutralBackground1Hover': colors.backgroundSecondary,
    '--colorNeutralBackground2': colors.backgroundSecondary,
    '--colorNeutralBackground3': colors.backgroundTertiary,
    '--colorBrandBackground': colors.accent,
    '--colorNeutralForegroundOnBrand': '#fff',
    '--colorBrandForegroundLink': dark ? '#5e8bdb' : '#175bcc',
    '--colorStrokeFocus2': colors.accent,
    '--durationSlow': '300ms',
    '--curveDecelerateMid': 'cubic-bezier(0, 0, 0.2, 1)',
  } as CSSProperties

  return (
    <div className="bw" style={variables}>
      <StyletronProvider value={engine}>
        {/* O BaseProvider traz o gerenciador de camadas: menus e diálogos nascem aqui dentro. */}
        <BaseProvider theme={theme} zIndex={5}>
          <div className="stage-frame">{children}</div>
        </BaseProvider>
      </StyletronProvider>
    </div>
  )
}
