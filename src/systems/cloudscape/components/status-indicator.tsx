import StatusIndicator, { type StatusIndicatorProps } from '@cloudscape-design/components/status-indicator'
import { propTable } from '../../code'
import { bool, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const types: [NonNullable<StatusIndicatorProps['type']>, string][] = [
  ['success', 'success'],
  ['error', 'error'],
  ['warning', 'warning'],
  ['info', 'info'],
  ['pending', 'pending'],
  ['in-progress', 'in-progress'],
  ['loading', 'loading'],
  ['stopped', 'stopped'],
  ['not-started', 'not-started'],
  ['log', 'log'],
]

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      <StatusIndicator
        type={values.type as StatusIndicatorProps['type']}
        colorOverride={values.colorOverride === 'none' || !values.colorOverride ? undefined : (values.colorOverride as StatusIndicatorProps['colorOverride'])}
        wrapText={values.wrapText !== false}
      >
        {String(values.text)}
      </StatusIndicator>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('type', 'Tipo', 'success', types),
    txt('text', 'Texto', 'Fila ativa', { prop: 'children' }),
    select('colorOverride', 'Outra cor', 'none', [['none', 'A do tipo'], ['blue', 'blue'], ['green', 'green'], ['grey', 'grey'], ['red', 'red'], ['yellow', 'yellow']]),
    bool('wrapText', 'Quebrar texto longo', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A <b>situação de um recurso</b> em pouco espaço: ícone, cor e texto. Cabe em tabelas, cartões e títulos.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'O texto diz o estado; a cor só reforça.', node: <Demo values={{ type: 'error', text: 'Falha na entrega' }} /> },
          bad: { caption: 'Só ícone e cor não bastam.', node: <Demo values={{ type: 'error', text: '' }} /> },
        },
      ]}
      tips={['Nunca dependa só da cor.', 'Use o mesmo tipo para o mesmo estado em todo o produto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['StatusIndicator'],
      body: [
        '<StatusIndicator',
        on('type', v.type !== 'success', `  type="${v.type}"`),
        on('colorOverride', v.colorOverride !== 'none', `  colorOverride="${v.colorOverride}"`),
        on('wrapText', !v.wrapText, '  wrapText={false}'),
        '>',
        `  {${JSON.stringify(v.text)}}`,
        '</StatusIndicator>',
      ],
    }),
  props: propTable<StatusIndicatorProps>()([
    { name: 'type', type: "'success' | 'error' | 'warning' | 'info' | 'pending' | 'in-progress' | 'loading' | 'stopped' | 'not-started' | 'log'", default: "'success'", description: 'O estado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto do estado.' },
    { name: 'colorOverride', type: "'blue' | 'green' | 'grey' | 'red' | 'yellow'", default: '—', description: 'Outra cor.' },
    { name: 'iconAriaLabel', type: 'string', default: '—', description: 'Nome do ícone para leitor de tela.' },
    { name: 'wrapText', type: 'boolean', default: 'true', description: 'Quebra ou corta texto longo.' },
  ]),
}

export default doc
