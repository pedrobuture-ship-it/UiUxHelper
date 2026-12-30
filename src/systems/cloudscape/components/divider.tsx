import Divider, { type DividerProps } from '@cloudscape-design/components/divider'
import { propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  const vertical = values.orientation === 'vertical'
  return (
    <div className="cs-field" style={{ display: 'flex', flexDirection: vertical ? 'row' : 'column', gap: 12 }}>
      <span>Entrada: 120 por minuto</span>
      <Divider orientation={values.orientation as DividerProps['orientation']} />
      <span>Saída: 118 por minuto</span>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Orientação', 'horizontal', [
      ['horizontal', 'Horizontal', 'Entre blocos empilhados.'],
      ['vertical', 'Vertical', 'Entre blocos lado a lado.'],
    ]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma linha que separa blocos <b>diferentes</b> quando o espaço sozinho não basta.
        </>
      }
      sections={[
        {
          title: 'Quando separar',
          good: { caption: 'Entre dois assuntos no mesmo bloco.', node: <Demo values={{ orientation: 'horizontal' }} /> },
          bad: {
            caption: 'Uma linha depois de cada item; para listas, use List.',
            node: (
              <div className="cs-field">
                {['web-01', 'web-02', 'fila-01'].map((name) => (
                  <div key={name}>
                    {name}
                    <Divider />
                  </div>
                ))}
              </div>
            ),
          },
        },
      ]}
      tips={['Não separe o que já está separado, como dois contêineres.', 'Entre colunas iguais, use as linhas do Column layout.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Divider'],
      body: [
        '<div style={{ display: \'flex\', flexDirection: ' + (v.orientation === 'vertical' ? "'row'" : "'column'") + ', gap: 12 }}>',
        '  <span>Entrada</span>',
        on('orientation', v.orientation === 'vertical', '  <Divider orientation="vertical" />'),
        v.orientation !== 'vertical' && '  <Divider />',
        '  <span>Saída</span>',
        '</div>',
      ],
    }),
  props: propTable<DividerProps>()([{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Sentido da linha.' }]),
}

export default doc
