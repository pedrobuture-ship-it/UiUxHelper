import Steps, { type StepsProps } from '@cloudscape-design/components/steps'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const toSteps = (v: Values): StepsProps.Step[] => [
  { status: 'success', header: 'Pedido recebido', details: v.details ? 'Às 09:12' : undefined, statusIconAriaLabel: 'Concluído' },
  { status: 'success', header: 'Recursos reservados', details: v.details ? 'Às 09:13' : undefined, statusIconAriaLabel: 'Concluído' },
  {
    status: v.third as StepsProps.Status,
    header: 'Instalando o serviço',
    details: v.details ? 'Costuma levar alguns minutos.' : undefined,
    statusIconAriaLabel: String(v.third),
  },
  { status: 'pending', header: 'Verificação final', statusIconAriaLabel: 'Pendente' },
]

const doc: ComponentDoc = {
  controls: [
    choice('third', 'Estado da etapa atual', 'loading', [
      ['loading', 'Em andamento'],
      ['success', 'Concluída'],
      ['warning', 'Alerta'],
      ['error', 'Falhou'],
      ['stopped', 'Parada'],
    ], { prop: 'steps' }),
    choice('orientation', 'Direção', 'vertical', [
      ['vertical', 'Vertical'],
      ['horizontal', 'Horizontal', 'Troque para vertical quando faltar largura.'],
    ]),
    bool('details', 'Anotações', true, { prop: 'steps' }),
    bool('lines', 'Linhas de ligação', true, { prop: 'connectorLines' }),
  ],
  Preview: ({ values }) => (
    <div className="cs-wide">
      <Steps steps={toSteps(values)} orientation={values.orientation as StepsProps['orientation']} connectorLines={values.lines ? 'visible' : 'none'} ariaLabel="Criação do serviço" />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra uma <b>sequência</b> de tarefas ou eventos, como um carregamento, um diagnóstico ou uma linha do tempo. Não
          serve para navegar.
        </>
      }
      sections={[
        {
          title: 'Quantas etapas',
          good: { caption: 'De três a sete, fáceis de percorrer.', node: <Steps steps={toSteps({ third: 'loading' }).slice(0, 3)} /> },
          bad: { caption: 'Uma etapa só não é sequência.', node: <Steps steps={toSteps({ third: 'loading' }).slice(2, 3)} /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Steps'],
      body: [
        '<Steps',
        on('orientation', v.orientation !== 'vertical', '  orientation="horizontal"'),
        on('lines', !v.lines, '  connectorLines="none"'),
        '  steps={[',
        line(`    { status: 'success', header: 'Pedido recebido'${v.details ? ", details: 'Às 09:12'" : ''} },`, v.details ? 'details' : undefined),
        line(`    { status: '${v.third}', header: 'Instalando o serviço' },`, 'third'),
        "    { status: 'pending', header: 'Verificação final' },",
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<StepsProps>()([
    { name: 'steps', type: 'ReadonlyArray<{ status; header; details; statusIconAriaLabel }>', default: '—', description: 'As etapas.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção.' },
    { name: 'connectorLines', type: "'visible' | 'none'", default: "'visible'", description: 'Linhas entre etapas.' },
    { name: 'renderStep', type: '(step) => { header; details; icon }', default: '—', description: 'Desenho próprio.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome da lista.' },
  ]),
}

export default doc
