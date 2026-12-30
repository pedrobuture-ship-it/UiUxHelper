import { Button, ConfigProvider, DatePicker, Input, Pagination, Space, Switch, theme, type ThemeConfig } from 'antd'
import type { ConfigProviderProps } from 'antd/es/config-provider'
import enUS from 'antd/es/locale/en_US'
import esES from 'antd/es/locale/es_ES'
import ptBR from 'antd/es/locale/pt_BR'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const locales = { pt_BR: ptBR, en_US: enUS, es_ES: esES }
const colors = { '#1677ff': 'Azul (padrão)', '#13a679': 'Verde', '#722ed1': 'Roxo', '#d4380d': 'Laranja' }

function Demo({ values: v }: { values: Values }) {
  const { token } = theme.useToken()
  // Um algoritmo aqui substitui o do pai, então o claro/escuro é repetido junto do compacto.
  const base = token.colorBgContainer === '#ffffff' ? theme.defaultAlgorithm : theme.darkAlgorithm
  const config: ThemeConfig = {
    algorithm: v.compact ? [base, theme.compactAlgorithm] : base,
    token: { colorPrimary: String(v.primary), colorInfo: String(v.primary), borderRadius: Number(v.radius) },
  }
  return (
    <ConfigProvider
      theme={config}
      locale={locales[v.locale as keyof typeof locales]}
      componentSize={v.size as ConfigProviderProps['componentSize']}
      componentDisabled={v.disabled as boolean}
    >
      <Space orientation="vertical" align="center">
        <Space wrap>
          <Button type="primary">Primário</Button>
          <Button>Padrão</Button>
          <Switch defaultChecked aria-label="Exemplo" />
        </Space>
        <Space wrap>
          <Input placeholder="Nome" />
          <DatePicker />
        </Space>
        <Pagination defaultCurrent={1} total={120} showSizeChanger />
      </Space>
    </ConfigProvider>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('primary', 'Cor principal', '#1677ff', Object.entries(colors) as [string, string][], { prop: 'theme.token.colorPrimary' }),
    range('radius', 'Arredondamento (px)', 6, [0, 16, 1], { prop: 'theme.token.borderRadius' }),
    bool('compact', 'Compacto', false, { prop: 'theme.algorithm' }),
    choice('size', 'Tamanho geral', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']], { prop: 'componentSize' }),
    choice('locale', 'Idioma', 'pt_BR', [['pt_BR', 'Português'], ['en_US', 'Inglês'], ['es_ES', 'Espanhol']]),
    bool('disabled', 'Tudo desativado', false, { prop: 'componentDisabled' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Configuração que vale para <b>todos os componentes abaixo</b>: tema, idioma, tamanho, direção e onde os popups são montados.</>}
      sections={[
        {
          title: 'Mudar o visual',
          good: { caption: 'Trocar tokens no tema: tudo acompanha, nos dois temas.', node: <p>theme.token.colorPrimary</p> },
          bad: { caption: 'Sobrescrever classes .ant- com CSS quebra a cada versão.', node: <p>.ant-btn {'{'} background: … !important {'}'}</p> },
        },
      ]}
      tips={['Sem locale, os textos prontos saem em inglês.', 'theme.algorithm aceita uma lista: escuro e compacto juntos.', 'Os chamados estáticos (message.success) não enxergam o provider.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ConfigProvider', ...(v.compact ? ['theme'] : [])],
      extraImports: [line(`import locale from 'antd/es/locale/${v.locale}'`, 'locale')],
      body: jsx(
        'ConfigProvider',
        [
          line('locale={locale}'),
          line('theme={{'),
          ...(v.compact ? [line('  algorithm: theme.compactAlgorithm,', 'compact')] : []),
          line(`  token: { colorPrimary: '${v.primary}', borderRadius: ${v.radius} },`, v.primary === '#1677ff' ? 'radius' : 'primary'),
          line('}}'),
          str('componentSize', v.size, 'medium'),
          flag('componentDisabled', v.disabled),
        ],
        lines('<Button type="primary">Primário</Button>'),
      ),
    }),
  props: propTable<ConfigProviderProps>()([
    { name: 'theme', type: '{ token, components, algorithm, cssVar }', default: '—', description: 'Tema.' },
    { name: 'locale', type: 'Locale', default: 'inglês', description: 'Textos prontos.' },
    { name: 'componentSize', type: "'small' | 'medium' | 'large'", default: '—', description: 'Tamanho geral.' },
    { name: 'componentDisabled', type: 'boolean', default: '—', description: 'Desativa tudo.' },
    { name: 'direction', type: "'ltr' | 'rtl'", default: "'ltr'", description: 'Direção da leitura.' },
    { name: 'getPopupContainer', type: '(gatilho) => HTMLElement', default: 'body', description: 'Onde os popups são montados.' },
    { name: 'csp', type: '{ nonce }', default: '—', description: 'Para Content Security Policy.' },
    { name: 'renderEmpty', type: '(componente) => ReactNode', default: '—', description: 'Vazio de todos os componentes.' },
  ]),
}

export default doc
