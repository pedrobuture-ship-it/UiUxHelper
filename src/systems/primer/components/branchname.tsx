import { BranchName } from '@primer/react'
import { GitBranchIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Nome', 'main', { prop: 'children' }),
    bool('icon', 'Ícone', false, { prop: false }),
    bool('link', 'É um link', true, { prop: 'as', hint: "Sem link, use as=\"span\"." }),
  ],
  Preview: ({ values }) => (
    <BranchName as={values.link ? 'a' : 'span'} href={values.link ? '#/primer/branchname' : undefined}>
      {values.icon ? <GitBranchIcon /> : null} {String(values.label)}
    </BranchName>
  ),
  Usage: () => <Usage intro="Nome de branch ou outra referência git, em fonte monoespaçada." tips={['Use só para referências do git, não como enfeite para código.']} />,
  code: (v) =>
    example({
      imports: ['BranchName'],
      extraImports: [icons('icon', v.icon, 'GitBranchIcon')],
      body: jsx('BranchName', [v.link ? { key: 'link', text: 'href="/tree/main"' } : { key: 'link', text: 'as="span"' }], [...(v.icon ? [line('<GitBranchIcon />', 'icon')] : []), text('label', v.label)]),
    }),
  props: propTable<ComponentProps<typeof BranchName>>()([
    { name: 'as', type: 'elemento', default: "'a'", description: 'span quando não navega.' },
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
  ]),
}
export default doc
