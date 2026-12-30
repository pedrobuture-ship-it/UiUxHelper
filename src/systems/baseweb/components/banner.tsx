import { Banner, type BannerProps } from 'baseui/banner'
import { Alert } from 'baseui/icon'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const kinds = { info: 'Contexto ou novidade.', positive: 'Deu certo.', warning: 'Pede atenção.', negative: 'Algo falhou.' }

const doc: ComponentDoc = {
  controls: [
    variant('kind', 'Tipo', 'info', kinds),
    txt('title', 'Título', 'Confirme seu telefone'),
    choice('hierarchy', 'Peso', 'low', [['low', 'Suave'], ['high', 'Forte']]),
    bool('artwork', 'Ícone', true, { prop: 'artwork' }),
    choice('action', 'Ação', 'trailing', [['none', 'Sem'], ['trailing', 'Ao lado'], ['below', 'Embaixo']]),
    bool('nested', 'Dentro de outro bloco'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 420, maxWidth: '100%' }}>
      <Banner
        kind={values.kind as BannerProps['kind']}
        title={String(values.title)}
        hierarchy={values.hierarchy as BannerProps['hierarchy']}
        artwork={values.artwork ? { icon: ({ size }) => <Alert size={size} /> } : undefined}
        action={values.action === 'none' ? undefined : { label: 'Confirmar', onClick: () => {}, position: values.action as 'below' }}
        nested={values.nested as boolean}
      >
        O motorista usa esse número para falar com você.
      </Banner>
    </div>
  ),
  Sample: ({ option }) => (
    <Banner kind={option as BannerProps['kind']} hierarchy="high" title="Aviso" overrides={{ Root: { style: { margin: 0 } } }} />
  ),
  Usage: () => <Usage intro="Mensagem em destaque na página, com título, texto e uma ação." tips={['Um banner por tela, no alto do assunto a que se refere.', 'Peso forte só quando for urgente.', 'Para algo que vale para o site inteiro, use System banner.']} />,
  code: (v) =>
    example({
      from: 'banner',
      imports: ['Banner'],
      extraImports: [!!v.artwork && { key: 'artwork', text: "import { Alert } from 'baseui/icon'" }],
      body: jsx(
        'Banner',
        [
          str('title', v.title, ''),
          str('kind', v.kind, 'info'),
          str('hierarchy', v.hierarchy, 'low'),
          !!v.artwork && { key: 'artwork', text: 'artwork={{ icon: ({ size }) => <Alert size={size} /> }}' },
          v.action !== 'none' && { key: 'action', text: `action={{ label: 'Confirmar', onClick: () => {}, position: '${v.action}' }}` },
          flag('nested', v.nested),
        ],
        [line('O motorista usa esse número para falar com você.')],
      ),
    }),
  props: propTable<BannerProps>()([
    { name: 'title', type: 'nó', default: '—', description: 'Título.' },
    { name: 'children', type: 'nó', default: '—', description: 'Texto.' },
    { name: 'kind', type: 'KIND', default: "'info'", description: 'Significado.' },
    { name: 'hierarchy', type: "'low' | 'high'", default: "'low'", description: 'Peso da cor.' },
    { name: 'artwork', type: '{ icon, type }', default: '—', description: 'Ícone ou selo.' },
    { name: 'action', type: '{ label, icon, onClick, position }', default: '—', description: 'Botão.' },
    { name: 'nested', type: 'boolean', default: 'false', description: 'Cantos menores, para ficar dentro de um cartão.' },
  ]),
}
export default doc
