import { Level, LevelItem, type LevelProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

const Demo = ({ values }: { values: Values }) => (
  <div className="ptf-full">
    <Level key={JSON.stringify(values)} hasGutter={values.hasGutter as boolean}>
      {Array.from({ length: Number(values.count ?? 3) }, (_, i) => (
        <LevelItem key={i}>
          <Block style={{ minHeight: 40 + (i % 2) * 24, minWidth: 70 }}>{i + 1}</Block>
        </LevelItem>
      ))}
    </Level>
  </div>
)

const doc: ComponentDoc = {
  controls: [range('count', 'Itens', 3, [2, 6, 1]), bool('hasGutter', 'Espaço mínimo entre itens', true, { prop: 'hasGutter' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Distribui itens <b>numa linha</b>, centralizados na vertical e espalhados de ponta a ponta.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucos itens: título de um lado, ação do outro.', node: <Demo values={{ count: 2, hasGutter: true }} /> },
          bad: { caption: 'Muitos itens quebram em linhas com vãos irregulares.', node: <Demo values={{ count: 6, hasGutter: true }} /> },
        },
      ]}
      tips={['Quando um item deve ocupar o que sobra, use Split.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Level', 'LevelItem'],
      body: lines(
        v.hasGutter ? ['<Level hasGutter>', 'hasGutter'] : ['<Level>', 'hasGutter'],
        ...Array.from({ length: Number(v.count) }, (_, i): [string, string] => [`  <LevelItem>${i + 1}</LevelItem>`, 'count']),
        '</Level>',
      ),
    }),
  props: propTable<LevelProps>()([{ name: 'hasGutter', type: 'boolean', default: 'false', description: 'Espaço entre os itens.' }]),
}

export default doc
