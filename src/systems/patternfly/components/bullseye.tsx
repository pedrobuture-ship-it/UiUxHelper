import { Bullseye, type BullseyeProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

const Demo = ({ values }: { values: Values }) => (
  <div className="ptf-box" style={{ height: Number(values.height ?? 200) }}>
    <Bullseye>
      <Block>Centro</Block>
    </Bullseye>
  </div>
)

const doc: ComponentDoc = {
  controls: [range('height', 'Altura da área', 200, [80, 320, 20])],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Centraliza <b>um único bloco</b> na vertical e na horizontal.
        </>
      }
      sections={[
        {
          title: 'Um só conteúdo',
          good: { caption: 'Um estado vazio, um indicador de carregamento, um diálogo.', node: <Demo values={{ height: 100 }} /> },
          bad: {
            caption: 'Vários blocos soltos precisam de outro leiaute.',
            node: (
              <div className="ptf-box" style={{ height: 100 }}>
                <Bullseye>
                  <Block>Um</Block>
                  <Block>Dois</Block>
                  <Block>Três</Block>
                </Bullseye>
              </div>
            ),
          },
        },
      ]}
      tips={['O contêiner precisa de altura para a centralização vertical aparecer.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Bullseye'],
      body: lines([`<div style={{ height: ${v.height} }}>`, 'height'], '  <Bullseye>', '    <div>Centro</div>', '  </Bullseye>', '</div>'),
    }),
  props: propTable<BullseyeProps>()([
    { name: 'component', type: 'keyof JSX.IntrinsicElements', default: "'div'", description: 'Elemento usado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O bloco a centralizar.' },
  ]),
}

export default doc
