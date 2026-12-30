import { ArrowLeft, Overflow, Search } from 'baseui/icon'
import { MobileHeader, type MobileHeaderProps } from 'baseui/mobile-header'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const nothing = () => {}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Detalhes da viagem'),
    choice('type', 'Tipo', 'fixed', [['fixed', 'Fixo', 'Faixa inteira com fundo.'], ['floating', 'Flutuante', 'Só os botões, sobre um mapa ou foto.']]),
    bool('expanded', 'Título grande'),
    bool('actions', 'Ações à direita', true, { prop: 'actionButtons' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 380, maxWidth: '100%' }}>
      <MobileHeader
        title={String(values.title)}
        type={values.type as MobileHeaderProps['type']}
        expanded={values.expanded as boolean}
        navButton={{ renderIcon: ArrowLeft, onClick: nothing, label: 'Voltar' }}
        actionButtons={values.actions ? [{ renderIcon: Search, onClick: nothing, label: 'Buscar' }, { renderIcon: Overflow, onClick: nothing, label: 'Mais opções' }] : undefined}
      />
    </div>
  ),
  Usage: () => <Usage intro="Topo de uma tela de celular: voltar, título e até duas ações." tips={['Todo botão só com ícone precisa de label.', 'O flutuante não mostra o título.', 'Use o título grande no alto de uma lista e o normal ao rolar.']} />,
  code: (v) =>
    example({
      from: 'mobile-header',
      imports: ['MobileHeader'],
      extraImports: [{ key: 'actions', text: `import { ArrowLeft${v.actions ? ', Search' : ''} } from 'baseui/icon'` }],
      body: jsx('MobileHeader', [
        str('title', v.title),
        str('type', v.type, 'fixed'),
        flag('expanded', v.expanded),
        { text: "navButton={{ renderIcon: ArrowLeft, onClick: () => history.back(), label: 'Voltar' }}" },
        !!v.actions && { key: 'actions', text: "actionButtons={[{ renderIcon: Search, onClick: () => {}, label: 'Buscar' }]}" },
      ]),
    }),
  props: propTable<MobileHeaderProps>()([
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'type', type: "'fixed' | 'floating'", default: "'fixed'", description: 'Com ou sem faixa.' },
    { name: 'expanded', type: 'boolean', default: 'false', description: 'Título grande, em outra linha.' },
    { name: 'navButton', type: 'IconButton', default: '—', description: 'Voltar ou fechar.' },
    { name: 'actionButtons', type: '[IconButton, IconButton]', default: '—', description: 'Até duas ações.' },
  ]),
}
export default doc
