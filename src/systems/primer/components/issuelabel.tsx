import { IssueLabel, type IssueLabelProps } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Variant = IssueLabelProps<'span'> extends { variant?: infer V } ? V : string
const colors = ['gray', 'red', 'orange', 'yellow', 'green', 'teal', 'cyan', 'blue', 'indigo', 'purple', 'pink', 'brown']

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'documentação', { prop: 'children' }),
    choice('variant', 'Cor', 'blue', colors),
  ],
  Preview: ({ values }) => <IssueLabel variant={values.variant as Variant}>{String(values.label)}</IssueLabel>,
  Usage: () => <Usage intro="Etiqueta de issue com cores que continuam legíveis nos temas claro e escuro." tips={['Experimental: importe de @primer/react/experimental.', 'O texto diz o que a etiqueta significa; a cor só ajuda a achar.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['IssueLabel'],
      body: jsx('IssueLabel', [str('variant', v.variant, 'gray')], [text('label', v.label)]),
    }),
  props: propTable<ComponentProps<typeof IssueLabel>>()([
    { name: 'variant', type: "'gray' | 'red' | 'blue' | …", default: "'gray'", description: 'Cor da paleta.' },
    { name: 'href', type: 'string', default: '—', description: 'Vira um link.' },
    { name: 'onClick', type: '(evento) => void', default: '—', description: 'Vira um botão.' },
  ]),
}
export default doc
