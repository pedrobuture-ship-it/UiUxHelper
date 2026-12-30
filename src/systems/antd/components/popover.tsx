import { Button, Popover, type PopoverProps } from 'antd'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'
import { placementControl } from '../placements'

const doc: ComponentDoc = {
  controls: [
    choice('trigger', 'Abre com', 'click', [
      ['click', 'Clique', 'Obrigatório se houver botão ou link dentro.'],
      ['hover', 'Mouse', 'Só para informação de apoio.'],
      ['focus', 'Foco', 'Ao chegar pelo teclado ou clicar.'],
    ]),
    placementControl(),
    txt('title', 'Título', 'Frete grátis'),
    bool('arrow', 'Seta', true),
    bool('action', 'Botão dentro', true, { prop: 'content' }),
  ],
  Preview: ({ values: v }) => (
    <Popover
      key={String(v.trigger)}
      trigger={v.trigger as PopoverProps['trigger']}
      placement={v.placement as PopoverProps['placement']}
      title={String(v.title) || undefined}
      arrow={v.arrow as boolean}
      content={
        <div style={{ maxWidth: 220 }}>
          <p style={{ marginTop: 0 }}>Vale para pedidos acima de R$ 200.</p>
          {!!v.action && <Button size="small">Ver regras</Button>}
        </div>
      }
    >
      <Button>Sobre o frete</Button>
    </Popover>
  ),
  Usage: () => (
    <Usage
      intro={<>Cartão que flutua junto de um elemento, com informação extra <b>e, se preciso, ações</b>.</>}
      sections={[
        {
          title: 'Popover, Tooltip ou Modal',
          good: { caption: 'Detalhe curto com um botão, sem sair do lugar.', node: <p>"Ver regras" ao lado do preço</p> },
          bad: { caption: 'Um formulário longo num cartão flutuante; use Modal ou Drawer.', node: <p>Cadastro completo num popover</p> },
        },
      ]}
      tips={['O filho precisa aceitar os eventos de mouse, foco e clique.', 'Com botão dentro, abra com clique: no toque e no teclado o mouse não existe.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Popover'],
      body: jsx(
        'Popover',
        [
          str('trigger', v.trigger, 'hover'),
          str('placement', v.placement, 'top'),
          str('title', v.title, ''),
          !v.arrow && { key: 'arrow', text: 'arrow={false}' },
          v.action
            ? { key: 'action', text: 'content={<Button size="small">Ver regras</Button>}' }
            : { key: 'action', text: 'content="Vale para pedidos acima de R$ 200."' },
        ],
        lines('<Button>Sobre o frete</Button>'),
      ),
    }),
  props: propTable<PopoverProps>()([
    { name: 'content', type: 'ReactNode | () => ReactNode', default: '—', description: 'Corpo do cartão.' },
    { name: 'title', type: 'ReactNode | () => ReactNode', default: '—', description: 'Título.' },
    { name: 'trigger', type: "'hover' | 'focus' | 'click' | 'contextMenu' | lista", default: "'hover'", description: 'O que abre.' },
    { name: 'placement', type: '12 posições', default: "'top'", description: 'Lado e alinhamento.' },
    { name: 'arrow', type: 'boolean | { pointAtCenter }', default: 'true', description: 'Seta.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Controla a abertura.' },
    { name: 'onOpenChange', type: '(aberto) => void', default: '—', description: 'Abriu ou fechou.' },
  ]),
}

export default doc
