import { CheckCircleOutlined } from '@ant-design/icons'
import { Timeline, type TimelineProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const items = (v: Values): TimelineProps['items'] => {
  const steps = [
    { title: '02/03', content: 'Pedido recebido', color: 'green' },
    { title: '03/03', content: 'Pagamento confirmado', color: 'green' },
    { title: '05/03', content: 'Saiu para entrega', color: 'blue' },
  ].map((s, i) => ({
    title: v.titles ? s.title : undefined,
    content: s.content,
    color: v.colors ? s.color : undefined,
    icon: v.icon && i === 0 ? <CheckCircleOutlined aria-label="Concluído" /> : undefined,
  }))
  return v.loading ? [...steps, { content: 'Aguardando assinatura', loading: true }] : steps
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Lado do texto', 'start', [['start', 'Início'], ['alternate', 'Alternado'], ['end', 'Fim']]),
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    choice('variant', 'Marcador', 'outlined', [['outlined', 'Contorno'], ['filled', 'Cheio']]),
    bool('titles', 'Datas', true, { prop: 'items.title' }),
    bool('colors', 'Cores', false, { prop: 'items.color' }),
    bool('icon', 'Ícone no primeiro', false, { prop: 'items.icon' }),
    bool('loading', 'Próximo passo em andamento', false, { prop: 'items.loading' }),
    bool('reverse', 'Mais recente primeiro'),
  ],
  Preview: ({ values: v }) => (
    <Timeline
      className="an-wide"
      mode={v.mode as TimelineProps['mode']}
      orientation={v.orientation as TimelineProps['orientation']}
      variant={v.variant as TimelineProps['variant']}
      reverse={v.reverse as boolean}
      items={items(v)}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Mostra acontecimentos <b>na ordem do tempo</b>, ligados por uma linha.</>}
      sections={[
        {
          title: 'Timeline ou Steps',
          good: { caption: 'Histórico do que já aconteceu.', node: <Timeline items={[{ content: 'Criado em 02/03' }, { content: 'Aprovado em 04/03' }]} /> },
          bad: { caption: 'Um assistente a preencher é Steps.', node: <p>Dados → Pagamento → Revisão</p> },
        },
      ]}
      tips={['Deixe clara a ordem: antiga ou recente primeiro.', 'Cor não basta para dizer se deu certo: escreva.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Timeline'],
      extraImports: [v.icon ? icons('CheckCircleOutlined') : false],
      setup: [
        line('const items = ['),
        line(`  { ${v.titles ? "title: '02/03', " : ''}content: 'Pedido recebido'${v.colors ? ", color: 'green'" : ''}${v.icon ? ', icon: <CheckCircleOutlined />' : ''} },`, 'icon'),
        line(`  { ${v.titles ? "title: '05/03', " : ''}content: 'Saiu para entrega'${v.colors ? ", color: 'blue'" : ''} },`, v.colors ? 'colors' : 'titles'),
        ...(v.loading ? [line("  { content: 'Aguardando assinatura', loading: true },", 'loading')] : []),
        ...lines(']', ''),
      ],
      body: jsx('Timeline', [str('mode', v.mode, 'start'), str('orientation', v.orientation, 'vertical'), str('variant', v.variant, 'outlined'), flag('reverse', v.reverse), line('items={items}')]),
    }),
  props: propTable<TimelineProps>()([
    { name: 'items', type: '{ title, content, color, icon, loading, placement }[]', default: '—', description: 'Os marcos.' },
    { name: 'mode', type: "'start' | 'alternate' | 'end'", default: "'start'", description: 'Lado do conteúdo.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção.' },
    { name: 'variant', type: "'filled' | 'outlined'", default: "'outlined'", description: 'Marcador.' },
    { name: 'reverse', type: 'boolean', default: 'false', description: 'Inverte a ordem.' },
    { name: 'titleSpan', type: 'number | string', default: '12', description: 'Espaço do título.' },
  ]),
}

export default doc
