import { Split, SplitItem, type SplitProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

const Demo = ({ values }: { values: Values }) => (
  <div className="ptf-full">
    <Split key={JSON.stringify(values)} hasGutter={values.hasGutter as boolean} isWrappable={values.isWrappable as boolean}>
      {['Ícone', 'Conteúdo', 'Ação'].map((t, i) => (
        <SplitItem key={t} isFilled={values.filled === String(i)}>
          <Block style={{ minHeight: 48 }}>{t}</Block>
        </SplitItem>
      ))}
    </Split>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('filled', 'Quem ocupa a sobra', '1', [['0', 'Primeiro'], ['1', 'Do meio'], ['2', 'Último'], ['none', 'Ninguém']], { prop: 'isFilled' }),
    bool('hasGutter', 'Espaço entre itens', true, { prop: 'hasGutter' }),
    bool('isWrappable', 'Pode quebrar linha', false, { prop: 'isWrappable' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Divide uma linha em partes em que <b>uma ocupa o espaço que sobra</b>.
        </>
      }
      sections={[
        {
          title: 'Sobra',
          good: { caption: 'O conteúdo cresce; ícone e ação ficam do seu tamanho.', node: <Demo values={{ filled: '1', hasGutter: true }} /> },
          bad: { caption: 'A ação esticada vira uma faixa.', node: <Demo values={{ filled: '2', hasGutter: true }} /> },
        },
      ]}
      tips={['O mesmo arranjo em coluna é o Stack.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Split', 'SplitItem'],
      body: lines(
        ['<Split', 'filled'],
        !!v.hasGutter && ['  hasGutter', 'hasGutter'],
        !!v.isWrappable && ['  isWrappable', 'isWrappable'],
        '>',
        ...['Ícone', 'Conteúdo', 'Ação'].map((t, i): [string, string] => [`  <SplitItem${v.filled === String(i) ? ' isFilled' : ''}>${t}</SplitItem>`, 'filled']),
        '</Split>',
      ),
    }),
  props: propTable<SplitProps>()([
    { name: 'hasGutter', type: 'boolean', default: 'false', description: 'Espaço entre os itens.' },
    { name: 'isWrappable', type: 'boolean', default: 'false', description: 'Deixa quebrar linha.' },
  ]),
}

export default doc
