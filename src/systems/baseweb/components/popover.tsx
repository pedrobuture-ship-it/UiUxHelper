import { Button } from 'baseui/button'
import { StatefulPopover, type StatefulPopoverProps } from 'baseui/popover'
import { flag, line, propTable } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const doc: ComponentDoc = {
  controls: [
    select('placement', 'Posição', 'bottom', ['auto', 'top', 'topLeft', 'topRight', 'right', 'bottom', 'bottomLeft', 'bottomRight', 'left']),
    choice('triggerType', 'Abre com', 'click', [['click', 'Clique'], ['hover', 'Mouse e foco']]),
    bool('showArrow', 'Seta', false),
    bool('closeButton', 'Botão no conteúdo', true, { prop: 'content' }),
  ],
  Preview: ({ values }) => (
    <StatefulPopover
      key={String(values.triggerType)}
      placement={values.placement as StatefulPopoverProps['placement']}
      triggerType={values.triggerType as StatefulPopoverProps['triggerType']}
      showArrow={values.showArrow as boolean}
      content={({ close }) => (
        <div style={{ padding: 16, maxWidth: 220 }}>
          <p style={{ marginTop: 0 }}>O preço sobe quando há muitos pedidos na região.</p>
          {!!values.closeButton && (
            <Button size="mini" onClick={close}>
              Entendi
            </Button>
          )}
        </div>
      )}
    >
      <Button kind="secondary">Por que está mais caro?</Button>
    </StatefulPopover>
  ),
  Usage: () => <Usage intro="Balão preso a um elemento, com conteúdo que pode ter botões e links." tips={['Abra no clique quando houver algo para usar dentro.', 'Para uma dica curta, só de texto, use Tooltip.', 'Não abra um popover dentro de outro.']} />,
  code: (v) =>
    example({
      from: 'popover',
      imports: ['StatefulPopover'],
      extraImports: [from('button', 'Button')],
      body: [
        line('<StatefulPopover'),
        { key: 'placement', text: `  placement="${v.placement}"` },
        ...[v.triggerType !== 'click' && { key: 'triggerType', text: '  triggerType="hover"' }, !!flag('showArrow', v.showArrow) && { key: 'showArrow', text: '  showArrow' }].filter((l) => !!l),
        { key: 'closeButton', text: v.closeButton ? '  content={({ close }) => <Button onClick={close}>Entendi</Button>}' : '  content="O preço sobe quando há muitos pedidos."' },
        line('>'),
        line('  <Button>Por que está mais caro?</Button>'),
        line('</StatefulPopover>'),
      ],
    }),
  props: propTable<StatefulPopoverProps>()([
    { name: 'content', type: 'nó | ({ close }) => nó', default: 'obrigatório', description: 'Conteúdo.' },
    { name: 'placement', type: 'PLACEMENT', default: "'auto'", description: 'Lado. Vira sozinho se não couber.' },
    { name: 'triggerType', type: "'click' | 'hover'", default: "'click'", description: 'Como abre.' },
    { name: 'showArrow', type: 'boolean', default: 'false', description: 'Seta.' },
    { name: 'accessibilityType', type: "'menu' | 'tooltip' | 'none'", default: "'menu'", description: 'Papel para leitores de tela.' },
    { name: 'returnFocus', type: 'boolean', default: 'true', description: 'Devolve o foco ao fechar.' },
    { name: 'mountNode', type: 'HTMLElement', default: '—', description: 'Onde montar.' },
  ]),
}
export default doc
