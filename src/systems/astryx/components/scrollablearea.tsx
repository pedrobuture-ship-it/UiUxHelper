import { ScrollableArea, type ScrollableAreaProps } from '@astryxdesign/core/ScrollableArea'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('axis', 'Direção', 'block', [['block', 'Vertical'], ['inline', 'Horizontal'], ['both', 'As duas']]),
    range('height', 'Altura', 160, [100, 260, 20]),
    choice('padding', 'Espaço', '2', [['0', '0'], ['2', '2'], ['4', '4']]),
  ],
  Preview: ({ values }) => (
    <div className="ax-box ax-narrow">
      <ScrollableArea axis={values.axis as ScrollableAreaProps['axis']} height={Number(values.height)} padding={Number(values.padding) as 2} label="Lista de pedidos">
        <ul style={{ width: values.axis === 'block' ? undefined : 520 }}>
          {Array.from({ length: 14 }, (_, i) => (
            <li key={i}>Pedido {1041 + i} · entregue na portaria do edifício central</li>
          ))}
        </ul>
      </ScrollableArea>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>ScrollableArea é uma <b>área com rolagem acessível</b>: entra no Tab só quando há o que rolar, para o teclado alcançar o resto.</>}
      sections={[
        {
          title: 'Uma rolagem só',
          good: { caption: 'Um viewport com nome claro.', node: <ScrollableArea height={70} label="Notas da versão"><p>Linha 1</p><p>Linha 2</p><p>Linha 3</p><p>Linha 4</p></ScrollableArea> },
          bad: { caption: 'Outra camada de rolagem em volta confunde.', node: <div>rolagem dentro de rolagem</div> },
        },
      ]}
      tips={['Dê um label que identifique o conteúdo.', 'Não esconda a barra sem outro sinal de que há mais.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ScrollableArea'],
      body: jsx('ScrollableArea', [str('axis', v.axis, 'block'), line(`height={${v.height}}`, 'height'), num('padding', v.padding, 0), line('label="Lista de pedidos"')], [line('<p>Conteúdo longo…</p>')]),
    }),
  props: propTable<ScrollableAreaProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome quando rola.' },
    { name: 'axis', type: "'inline' | 'block' | 'both'", default: "'block'", description: 'Direção.' },
    { name: 'height', type: 'number | string', default: '—', description: 'Altura.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '0', description: 'Espaço do conteúdo.' },
    { name: 'overscroll', type: "'allow' | 'contain'", default: "'allow'", description: 'Se a rolagem passa para fora.' },
    { name: 'role', type: "'group' | 'region'", default: "'group'", description: 'Semântica.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
  ]),
}

export default doc
