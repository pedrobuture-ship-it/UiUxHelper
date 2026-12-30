import { Button } from 'baseui/button'
import { StatefulTooltip, type StatefulTooltipProps } from 'baseui/tooltip'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Texto', 'Salva para a próxima viagem'),
    select('placement', 'Posição', 'top', ['auto', 'top', 'right', 'bottom', 'left']),
    bool('showArrow', 'Seta', false),
  ],
  Preview: ({ values }) => (
    <div style={{ paddingTop: 48 }}>
      <StatefulTooltip accessibilityType="tooltip" content={String(values.content)} placement={values.placement as StatefulTooltipProps['placement']} showArrow={values.showArrow as boolean}>
        <Button kind="secondary">Favoritar</Button>
      </StatefulTooltip>
    </div>
  ),
  Usage: () => <Usage intro="Texto curto que aparece ao passar o mouse ou focar, para explicar um elemento." tips={['Só texto de apoio: nada essencial, porque no toque ele quase não aparece.', 'Sem botões ou links dentro.', 'Botão só com ícone precisa de aria-label, mesmo com tooltip.']} />,
  code: (v) =>
    example({
      from: 'tooltip',
      imports: ['StatefulTooltip'],
      extraImports: [from('button', 'Button')],
      body: jsx('StatefulTooltip', [str('content', v.content), str('placement', v.placement), flag('showArrow', v.showArrow)], [line('<Button>Favoritar</Button>')]),
    }),
  props: propTable<StatefulTooltipProps>()([
    { name: 'content', type: 'nó', default: 'obrigatório', description: 'Texto.' },
    { name: 'placement', type: 'PLACEMENT', default: "'auto'", description: 'Lado.' },
    { name: 'showArrow', type: 'boolean', default: 'false', description: 'Seta.' },
    { name: 'onMouseEnterDelay', type: 'number', default: '200', description: 'Espera antes de abrir, em ms.' },
  ]),
}
export default doc
