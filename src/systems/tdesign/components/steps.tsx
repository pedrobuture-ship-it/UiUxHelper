import { Steps, type StepItemProps, type StepsProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const { StepItem } = Steps
const steps = [
  { title: 'Carrinho', content: 'Itens escolhidos' },
  { title: 'Entrega', content: 'Endereço e prazo' },
  { title: 'Pagamento', content: 'Forma e parcelas' },
]

function Demo({ values: v }: { values: Values }) {
  const [current, setCurrent] = useState(1)
  return (
    <div className="td-wide">
      <Steps
        current={current}
        onChange={(n) => setCurrent(Number(n))}
        layout={v.layout as StepsProps['layout']}
        separator={v.separator as StepsProps['separator']}
        theme={v.theme as StepsProps['theme']}
        sequence={v.sequence as StepsProps['sequence']}
        readonly={v.readonly as boolean}
      >
        {steps.map((s, i) => (
          <StepItem key={s.title} value={i} title={s.title} content={v.content ? s.content : ''} status={i === current && v.status !== 'default' ? (v.status as StepItemProps['status']) : undefined} />
        ))}
      </Steps>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    choice('theme', 'Marcador', 'default', [['default', 'Número'], ['dot', 'Ponto']]),
    choice('separator', 'Ligação', 'line', [['line', 'Linha'], ['dashed', 'Tracejada'], ['arrow', 'Seta']]),
    choice('sequence', 'Ordem', 'positive', [['positive', 'Normal'], ['reverse', 'Invertida', 'De baixo para cima, na vertical.']]),
    select('status', 'Estado da etapa atual', 'default', [['default', 'Automático'], ['process', 'Em andamento'], ['finish', 'Concluída'], ['error', 'Erro']], { prop: 'StepItem.status' }),
    bool('content', 'Descrições', true, { prop: 'StepItem.content' }),
    bool('readonly', 'Só leitura', false, { hint: 'Sem isso, clicar numa etapa vai até ela.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Steps mostra <b>quantas etapas há e em qual se está</b> numa tarefa que não se faz de uma vez.</>}
      sections={[
        {
          title: 'Poucas etapas',
          good: { caption: 'Três a cinco etapas cabem lado a lado.', node: <Steps current={1} readonly options={[{ title: 'Dados' }, { title: 'Envio' }]} /> },
          bad: { caption: 'Com muitas, a linha precisa de rolagem: junte etapas ou use a vertical.', node: <p>1 2 3 4 5 6 7 8 9 10 ▸</p> },
        },
      ]}
      tips={['Falha numa etapa fica vermelha; alerta, laranja.', 'Evite rolagem horizontal.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Steps'],
      setup: [line('const { StepItem } = Steps'), line('')],
      body: jsx(
        'Steps',
        [
          line('defaultCurrent={1}'),
          str('layout', v.layout, 'horizontal'),
          str('theme', v.theme, 'default'),
          str('separator', v.separator, 'line'),
          str('sequence', v.sequence, 'positive'),
          flag('readonly', v.readonly),
        ],
        steps.map((s, i) =>
          line(
            `<StepItem title="${s.title}"${v.content ? ` content="${s.content}"` : ''}${i === 1 && v.status !== 'default' ? ` status="${v.status}"` : ''} />`,
            i === 1 && v.status !== 'default' ? 'status' : 'content',
          ),
        ),
      ),
    }),
  props: propTable<StepsProps>()([
    { name: 'current', type: 'string | number', default: '—', description: 'Etapa atual (ou defaultCurrent).' },
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'theme', type: "'default' | 'dot'", default: "'default'", description: 'Número ou ponto.' },
    { name: 'separator', type: "'line' | 'dashed' | 'arrow'", default: "'line'", description: 'Ligação entre etapas.' },
    { name: 'sequence', type: "'positive' | 'reverse'", default: "'positive'", description: 'Ordem de exibição.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Sem navegação por clique.' },
    { name: 'options', type: 'StepItemProps[]', default: '—', description: 'Etapas em dados: title, content, status, icon, extra, value.' },
    { name: 'onChange', type: '(current, previous) => void', default: '—', description: 'Trocou de etapa.' },
  ]),
}

export default doc
