import {
  Button,
  Checkbox,
  FluentProvider,
  Input,
  Switch,
  teamsDarkTheme,
  teamsHighContrastTheme,
  teamsLightTheme,
  webDarkTheme,
  webLightTheme,
  type FluentProviderProps,
} from '@fluentui/react-components'
import { bool, variant } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const themes = {
  webLightTheme,
  webDarkTheme,
  teamsLightTheme,
  teamsDarkTheme,
  teamsHighContrastTheme,
}

type ThemeName = keyof typeof themes

const doc: ComponentDoc = {
  controls: [
    variant('theme', 'Tema', 'webDarkTheme', {
      webLightTheme: 'Claro, para a web.',
      webDarkTheme: 'Escuro, para a web.',
      teamsLightTheme: 'Claro, com o roxo do Teams.',
      teamsDarkTheme: 'Escuro do Teams.',
      teamsHighContrastTheme: 'Alto contraste.',
    }),
    bool('rtl', 'Direita para a esquerda', false, { prop: 'dir', hint: 'Para idiomas como árabe e hebraico.' }),
  ],

  Preview: ({ values }) => (
    <FluentProvider theme={themes[values.theme as ThemeName]} dir={values.rtl ? 'rtl' : 'ltr'} style={{ borderRadius: 8 }}>
      <div className="stack" style={{ padding: 18, width: 260 }}>
        <Input placeholder="Seu nome" aria-label="Seu nome" />
        <Checkbox defaultChecked label="Receber avisos" />
        <Switch defaultChecked label="Lembrar de mim" />
        <Button appearance="primary">Entrar</Button>
      </div>
    </FluentProvider>
  ),
  Sample: ({ option }) => (
    <FluentProvider theme={themes[option as ThemeName]} style={{ padding: 4, borderRadius: 4 }}>
      <Button size="small" appearance="primary">
        Aa
      </Button>
    </FluentProvider>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Entrega o <b>tema e a direção do texto</b> a todos os componentes dentro dele. Sem um provider, os
          componentes aparecem sem estilo.
        </>
      }
      tips={[
        'Um no topo do app; outros só onde uma seção pede outro tema.',
        'Para a cor da sua marca, gere o tema com createLightTheme e createDarkTheme.',
        'O "Tema escuro" das outras janelas é este componente.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button', 'FluentProvider', String(v.theme)],
      body: jsx(
        'FluentProvider',
        [{ key: 'theme', text: `theme={${v.theme}}` }, str('rtl', v.rtl ? 'rtl' : 'ltr', 'ltr', 'dir')],
        [line('<Button appearance="primary">Entrar</Button>')],
      ),
    }),

  props: propTable<FluentProviderProps>()([
    { name: 'theme', type: 'Partial<Theme>', default: 'herda do pai', description: 'Cores, fontes e espaçamentos.' },
    { name: 'dir', type: "'ltr' | 'rtl'", default: "'ltr'", description: 'Direção do texto.' },
    { name: 'applyStylesToPortals', type: 'boolean', default: 'true', description: 'Leva o tema a menus e diálogos.' },
    { name: 'targetDocument', type: 'Document', default: 'document', description: 'Documento alvo, como um iframe.' },
    { name: 'customStyleHooks_unstable', type: 'object', default: '—', description: 'Sobrescreve estilos de componentes.' },
  ]),
}

export default doc
