import { Timeline, type TimelineProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const { Item } = Timeline

const EVENTS = [
  ['1º mar', 'Pedido criado'],
  ['2 mar', 'Pagamento aprovado'],
  ['4 mar', 'Saiu para entrega'],
]

// Deitada, a data só vai em cima ou embaixo.
const labelAlign = (v: Values) => {
  if (v.layout !== 'horizontal' || v.align === 'alternate') return String(v.align)
  return v.align === 'left' ? 'top' : 'bottom'
}

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-full" style={{ maxWidth: v.layout === 'horizontal' ? undefined : 420, margin: '0 auto', overflowX: 'auto' }}>
    <Timeline
      layout={v.layout as TimelineProps['layout']}
      labelAlign={labelAlign(v) as TimelineProps['labelAlign']}
      mode={v.mode as TimelineProps['mode']}
      theme={v.theme as TimelineProps['theme']}
      reverse={v.reverse as boolean}
    >
      {EVENTS.map(([label, content], i) => (
        <Item key={label} label={label} loading={v.loading && i === 2 ? true : undefined} dotColor={v.colors ? ['success', 'success', 'primary'][i] : undefined}>
          {content}
        </Item>
      ))}
    </Timeline>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Direção', 'vertical', [['vertical', 'Coluna'], ['horizontal', 'Linha']], { prop: 'layout' }),
    choice('align', 'Lado da data', 'left', [['left', 'Antes', 'À esquerda na coluna, em cima na linha.'], ['right', 'Depois', 'À direita na coluna, embaixo na linha.'], ['alternate', 'Alternado']], { prop: 'labelAlign' }),
    choice('mode', 'Data e texto', 'alternate', [['alternate', 'Lados opostos'], ['same', 'Mesmo lado']], { prop: 'mode' }),
    choice('theme', 'Marca', 'default', [['default', 'Círculo'], ['dot', 'Ponto']], { prop: 'theme' }),
    bool('colors', 'Cores por situação', false, { prop: 'dotColor' }),
    bool('loading', 'Último em andamento', false, { prop: 'loading' }),
    bool('reverse', 'Ordem invertida', false, { prop: 'reverse' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Timeline <b>liga acontecimentos na ordem do tempo</b>, na vertical ou na horizontal.</>}
      sections={[
        {
          title: 'Sempre em ordem',
          good: { caption: 'Do mais antigo ao mais novo (ou o contrário, o tempo todo).', node: <Timeline mode="same"><Item label="1º mar">Criado</Item><Item label="2 mar">Pago</Item><Item label="4 mar">Enviado</Item></Timeline> },
          bad: { caption: 'Datas embaralhadas quebram a leitura.', node: <Timeline mode="same"><Item label="4 mar">Enviado</Item><Item label="1º mar">Criado</Item><Item label="2 mar">Pago</Item></Timeline> },
        },
      ]}
      tips={['Título curto; se precisar, acrescente a descrição embaixo.', 'Alinhe o texto para o lado da linha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Timeline'],
      body: jsx(
        'Timeline',
        [
          str('layout', v.layout, 'vertical'),
          str('align', labelAlign(v), v.layout === 'horizontal' ? undefined : 'left', 'labelAlign'),
          str('mode', v.mode, 'alternate'),
          str('theme', v.theme, 'default'),
          raw('reverse', v.reverse, 'reverse'),
        ],
        lines(
          [`<Timeline.Item label="1º mar"${v.colors ? ' dotColor="success"' : ''}>Pedido criado</Timeline.Item>`, 'colors'],
          [`<Timeline.Item label="4 mar"${v.loading ? ' loading' : ''}>Saiu para entrega</Timeline.Item>`, 'loading'],
        ),
      ),
    }),
  props: propTable<TimelineProps>()([
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'vertical'", description: 'Direção.' },
    { name: 'labelAlign', type: "'left' | 'right' | 'alternate' | 'top' | 'bottom'", default: "'left'", description: 'Posição da data.' },
    { name: 'mode', type: "'alternate' | 'same'", default: "'alternate'", description: 'Data e texto em lados opostos ou juntos.' },
    { name: 'theme', type: "'default' | 'dot'", default: "'default'", description: 'Desenho da marca.' },
    { name: 'reverse', type: 'boolean', default: 'false', description: 'Inverte a ordem.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os Timeline.Item: label, dot, dotColor, loading.' },
  ]),
}

export default doc
