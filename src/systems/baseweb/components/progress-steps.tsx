import { NumberedStep, ProgressSteps, Step, type ProgressStepsProps } from 'baseui/progress-steps'
import { line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const steps = [['Pedido feito', 'Recebemos seu pedido.'], ['Em preparo', 'A loja está separando.'], ['A caminho', 'Chega em 12 minutos.'], ['Entregue', 'Bom proveito.']]

const doc: ComponentDoc = {
  controls: [
    range('current', 'Etapa atual', 1, [0, 3, 1]),
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    bool('numbered', 'Numerado', false, { prop: false }),
    bool('alwaysShowDescription', 'Manter descrições'),
  ],
  Preview: ({ values }) => {
    const Item = values.numbered ? NumberedStep : Step
    return (
      <div style={{ width: values.orientation === 'horizontal' ? '100%' : 260 }}>
        <ProgressSteps current={Number(values.current)} orientation={values.orientation as ProgressStepsProps['orientation']} alwaysShowDescription={values.alwaysShowDescription as boolean}>
          {steps.map(([title, text]) => (
            <Item key={title} title={title}>
              {text}
            </Item>
          ))}
        </ProgressSteps>
      </div>
    )
  },
  Usage: () => <Usage intro="Mostra as etapas de um processo e em qual delas a pessoa está." tips={['De três a cinco etapas, com nomes curtos.', 'current começa em zero.', 'Para um andamento contínuo, use Progress bar.']} />,
  code: (v) => {
    const name = v.numbered ? 'NumberedStep' : 'Step'
    return example({
      from: 'progress-steps',
      imports: ['ProgressSteps', name],
      body: [
        line('<ProgressSteps'),
        { key: 'current', text: `  current={${v.current}}` },
        ...(v.orientation !== 'vertical' ? [{ key: 'orientation', text: '  orientation="horizontal"' }] : []),
        ...(v.alwaysShowDescription ? [{ key: 'alwaysShowDescription', text: '  alwaysShowDescription' }] : []),
        line('>'),
        ...steps.map(([title, text]) => ({ key: 'numbered', text: `  <${name} title="${title}">${text}</${name}>` })),
        line('</ProgressSteps>'),
      ],
    })
  },
  props: propTable<ProgressStepsProps>()([
    { name: 'current', type: 'number', default: '0; no React 19, informe sempre', description: 'Índice da etapa atual.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção.' },
    { name: 'alwaysShowDescription', type: 'boolean', default: 'false', description: 'Mantém o texto das etapas concluídas.' },
    { name: 'children', type: 'Step[] ou NumberedStep[]', default: '—', description: 'As etapas, com title e texto.' },
  ]),
}
export default doc
