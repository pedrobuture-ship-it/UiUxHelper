import { Heading } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Heading>

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Configurações do repositório', { prop: 'children' }),
    choice('as', 'Nível', 'h2', ['h1', 'h2', 'h3', 'h4'], { hint: 'A estrutura da página, lida por leitores de tela.' }),
    choice('size', 'Aparência', 'padrão', [['padrão', 'Padrão'], ['large', 'Grande'], ['medium', 'Média'], ['small', 'Pequena']], { prop: 'variant', hint: 'Muda só o visual.' }),
  ],
  Preview: ({ values }) => (
    <Heading as={values.as as Props['as']} variant={values.size === 'padrão' ? undefined : (values.size as Props['variant'])}>
      {String(values.label)}
    </Heading>
  ),
  Usage: () => <Usage intro="Títulos. O nível (as) monta a estrutura da página; a aparência (variant) é independente." tips={['Não pule níveis só para conseguir um tamanho: troque o variant.', 'Um h1 por página.']} />,
  code: (v) =>
    example({
      imports: ['Heading'],
      body: jsx('Heading', [str('as', v.as, 'h2'), str('size', v.size, 'padrão', 'variant')], [text('label', v.label)]),
    }),
  props: propTable<Props>()([
    { name: 'as', type: "'h1' … 'h6'", default: "'h2'", description: 'Nível semântico.' },
    { name: 'variant', type: "'large' | 'medium' | 'small'", default: '—', description: 'Tamanho visual.' },
  ]),
}
export default doc
