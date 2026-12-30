import { Stack, StackItem, type StackProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

const Demo = ({ values }: { values: Values }) => (
  <div className="ptf-field" style={{ height: 220 }}>
    <Stack key={JSON.stringify(values)} hasGutter={values.hasGutter as boolean} style={{ height: '100%' }}>
      {['Cabeçalho', 'Corpo', 'Rodapé'].map((t, i) => (
        <StackItem key={t} isFilled={values.filled === String(i)}>
          <Block style={{ height: '100%' }}>{t}</Block>
        </StackItem>
      ))}
    </Stack>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('filled', 'Quem ocupa a sobra', '1', [['0', 'Primeiro'], ['1', 'Do meio'], ['2', 'Último'], ['none', 'Ninguém']], { prop: 'isFilled' }),
    bool('hasGutter', 'Espaço entre itens', true, { prop: 'hasGutter' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Empilha blocos <b>na vertical</b>, com um deles ocupando a altura que sobra.
        </>
      }
      sections={[
        {
          title: 'Sobra',
          good: { caption: 'O corpo cresce e o rodapé fica no fim.', node: <Demo values={{ filled: '1', hasGutter: true }} /> },
          bad: { caption: 'Sem ninguém ocupando a sobra, o rodapé flutua no meio.', node: <Demo values={{ filled: 'none', hasGutter: true }} /> },
        },
      ]}
      tips={['Dê altura ao contêiner para a sobra existir.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Stack', 'StackItem'],
      body: lines(
        v.hasGutter ? ['<Stack hasGutter>', 'hasGutter'] : ['<Stack>', 'hasGutter'],
        ...['Cabeçalho', 'Corpo', 'Rodapé'].map((t, i): [string, string] => [`  <StackItem${v.filled === String(i) ? ' isFilled' : ''}>${t}</StackItem>`, 'filled']),
        '</Stack>',
      ),
    }),
  props: propTable<StackProps>()([{ name: 'hasGutter', type: 'boolean', default: 'false', description: 'Espaço entre os itens.' }]),
}

export default doc
