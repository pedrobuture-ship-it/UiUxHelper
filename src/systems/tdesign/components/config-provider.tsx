import { ConfigProvider, DatePicker, Input, Pagination, type ConfigProviderProps } from 'tdesign-react'
import enUS from 'tdesign-react/es/locale/en_US'
import { useContext } from 'react'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { PortalContext } from '../context'
import { example, lines } from '../kit'
import ptBR from '../locale'

function Demo({ values: v }: { values: Values }) {
  const portal = useContext(PortalContext)
  const config = {
    ...(v.locale === 'en' ? enUS : ptBR),
    attach: () => portal ?? document.body,
    ...(!v.ripple && { animation: { exclude: ['ripple' as const] } }),
  }
  return (
    // A chave recria os campos quando o idioma muda.
    <ConfigProvider key={`${v.locale}-${v.ripple}`} globalConfig={config}>
      <div className="stack td-field">
        <Input clearable />
        <DatePicker clearable />
        <Pagination total={120} defaultPageSize={10} size="small" showPageNumber={false} />
      </div>
    </ConfigProvider>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('locale', 'Textos internos', 'pt', [
      ['pt', 'Português', 'Objeto escrito para esta vitrine: o pacote não traz pt-BR.'],
      ['en', 'Inglês', 'O en_US que vem no pacote.'],
    ], { prop: 'globalConfig' }),
    bool('ripple', 'Onda ao clicar', true, { prop: 'globalConfig.animation', hint: 'A animação "ripple" dos componentes.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ConfigProvider muda <b>de uma vez</b> o que vale para todos os componentes abaixo dele: textos, animações, onde os popups são montados e o prefixo das classes.</>}
      sections={[
        {
          title: 'Uma vez, no alto',
          good: { caption: 'Um provider na raiz do app.', node: <p>{'<ConfigProvider> → <App />'}</p> },
          bad: { caption: 'Repetir a mesma configuração em cada tela.', node: <p>Um provider por formulário</p> },
        },
      ]}
      tips={[
        'Sem globalConfig, os textos saem em chinês (o padrão do pacote).',
        'Os plugins (MessagePlugin e afins) não leem o attach daqui: passe o deles na chamada.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ConfigProvider', 'DatePicker', 'Input'],
      extraImports: [
        v.locale === 'en'
          ? { key: 'locale', text: "import locale from 'tdesign-react/es/locale/en_US'" }
          : { key: 'locale', text: "import locale from './pt-BR' // seu objeto de textos" },
      ],
      setup: v.ripple ? [] : [line("const globalConfig = { ...locale, animation: { exclude: ['ripple' as const] } }", 'ripple'), line('')],
      body: lines(
        v.ripple ? ['<ConfigProvider globalConfig={locale}>', 'locale'] : ['<ConfigProvider globalConfig={globalConfig}>', 'ripple'],
        '  <Input clearable />',
        '  <DatePicker clearable />',
        '</ConfigProvider>',
      ),
    }),
  props: propTable<ConfigProviderProps>()([
    { name: 'globalConfig', type: 'GlobalConfigProvider', default: '—', description: 'Textos por componente, animation, attach e classPrefix.' },
  ]),
}

export default doc
