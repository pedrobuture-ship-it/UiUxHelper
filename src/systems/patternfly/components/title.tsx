import { Title, type TitleProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <Title headingLevel={(values.headingLevel ?? 'h2') as TitleProps['headingLevel']} size={values.size && values.size !== 'auto' ? (values.size as TitleProps['size']) : undefined}>
      {String(values.text)}
    </Title>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto', 'Faturas do mês'),
    choice('headingLevel', 'Nível', 'h2', [['h1', 'h1'], ['h2', 'h2'], ['h3', 'h3'], ['h4', 'h4'], ['h5', 'h5'], ['h6', 'h6']], { prop: 'headingLevel' }),
    choice('size', 'Tamanho visual', 'auto', [['auto', 'Do nível'], ['md', 'M'], ['lg', 'G'], ['xl', 'GG'], ['2xl', '2XG'], ['3xl', '3XG'], ['4xl', '4XG']], { prop: 'size' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um título com o <b>nível</b> (estrutura) separado do <b>tamanho</b> (aparência).
        </>
      }
      sections={[
        {
          title: 'Ordem dos níveis',
          good: { caption: 'Os níveis seguem a estrutura: h2, depois h3.', node: <div><Demo values={{ text: 'Faturamento', headingLevel: 'h2' }} /><Demo values={{ text: 'Este mês', headingLevel: 'h3' }} /></div> },
          bad: { caption: 'Escolher o nível pelo tamanho confunde quem navega por títulos.', node: <div><Demo values={{ text: 'Faturamento', headingLevel: 'h5' }} /><Demo values={{ text: 'Este mês', headingLevel: 'h2' }} /></div> },
        },
      ]}
      tips={['Para mudar só a aparência, use size.', 'Para um bloco de texto corrido com títulos, use Content.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Title'],
      body: jsx('Title', [{ text: `headingLevel="${v.headingLevel}"`, key: 'headingLevel' }, v.size !== 'auto' && { text: `size="${v.size}"`, key: 'size' }], [{ text: `{${JSON.stringify(String(v.text))}}`, key: 'text' }]),
    }),
  props: propTable<TitleProps>()([
    { name: 'headingLevel', type: "'h1' … 'h6'", default: '—', description: 'Elemento HTML (obrigatório).' },
    { name: 'size', type: "'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'", default: 'conforme o nível', description: 'Tamanho visual.' },
  ]),
}

export default doc
