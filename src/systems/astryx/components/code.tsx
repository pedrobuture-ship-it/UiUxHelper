import { Code, type CodeProps } from '@astryxdesign/core/Code'
import { Text } from '@astryxdesign/core/Text'
import { jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('children', 'Código', 'npm run dev'),
    choice('color', 'Cor', 'primary', [['primary', 'Principal'], ['secondary', 'Apoio'], ['inherit', 'Herdada']]),
    bool('inherit', 'Tamanho do texto', false, { prop: 'size="inherit"' }),
  ],
  Preview: ({ values }) => (
    <Text type="large">
      Rode{' '}
      <Code color={values.color as CodeProps['color']} size={values.inherit ? 'inherit' : undefined}>
        {String(values.children)}
      </Code>{' '}
      para começar.
    </Text>
  ),
  Usage: () => (
    <Usage
      intro={<>Code marca um <b>termo técnico curto dentro da frase</b>: comando, propriedade, caminho de arquivo.</>}
      sections={[
        {
          title: 'Uma linha só',
          good: { caption: 'No meio do texto.', node: <Text>Edite <Code>theme.ts</Code> e salve.</Text> },
          bad: { caption: 'Várias linhas pedem CodeBlock.', node: <Code>{'const a = 1\nconst b = 2\nconst c = a + b'}</Code> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['Code'], body: jsx('Code', [str('color', v.color, 'primary'), !!v.inherit && line('size="inherit"', 'inherit')], [text('children', v.children)]) }),
  props: propTable<CodeProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O código.' },
    { name: 'color', type: "'primary' | 'secondary' | 'inherit'", default: "'primary'", description: 'Cor do texto.' },
    { name: 'size', type: "'inherit'", default: '—', description: 'Usa o tamanho do texto em volta.' },
  ]),
}

export default doc
