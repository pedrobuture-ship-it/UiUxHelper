import { ListItem, OrderedList, UnorderedList } from '@carbon/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof UnorderedList>

function Demo({ values }: { values: Values }) {
  const List = values.ordered ? OrderedList : UnorderedList
  return (
    <List isExpressive={values.isExpressive as boolean}>
      <ListItem>Criar a conta</ListItem>
      <ListItem>
        Configurar o projeto
        {values.nested !== 'no' && (
          <UnorderedList nested isExpressive={values.isExpressive as boolean}>
            <ListItem>Escolher a região</ListItem>
            <ListItem>Convidar a equipe</ListItem>
          </UnorderedList>
        )}
      </ListItem>
      <ListItem>Publicar</ListItem>
    </List>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('ordered', 'Numerada', false, { prop: false, hint: 'Numere quando a ordem importa.' }),
    choice('nested', 'Sublista', 'yes', [['yes', 'Com'], ['no', 'Sem']], { prop: false }),
    bool('isExpressive', 'Texto expressivo', false, { hint: 'Letra maior, para páginas de conteúdo.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Listas ordenadas e não ordenadas com os marcadores e o espaçamento do Carbon."
      sections={[
        {
          title: 'Ordem',
          good: { caption: 'Passos em sequência: numerados.', node: <Demo values={{ ordered: true, nested: 'no' }} /> },
          bad: { caption: 'Passos com marcadores não mostram a ordem.', node: <Demo values={{ ordered: false, nested: 'no' }} /> },
        },
      ]}
      tips={['Para linhas clicáveis ou com ações, use ContainedList ou StructuredList.']}
    />
  ),
  code: (v) => {
    const tag = v.ordered ? 'OrderedList' : 'UnorderedList'
    const items = [line('<ListItem>Criar a conta</ListItem>'), line('<ListItem>Publicar</ListItem>')]
    if (v.nested === 'yes') items.splice(1, 0, line('<ListItem>', 'nested'), line('  Configurar', 'nested'), line('  <UnorderedList nested>', 'nested'), line('    <ListItem>Convidar a equipe</ListItem>', 'nested'), line('  </UnorderedList>', 'nested'), line('</ListItem>', 'nested'))
    return example({ imports: [...new Set([tag, 'ListItem', ...(v.nested === 'yes' ? ['UnorderedList'] : [])])], body: jsx(tag, [flag('isExpressive', v.isExpressive)], items) })
  },
  props: propTable<Props>()([
    { name: 'nested', type: 'boolean', default: 'false', description: 'Indica uma lista dentro de outra.' },
    { name: 'isExpressive', type: 'boolean', default: 'false', description: 'Tipografia expressiva.' },
    { name: 'children', type: 'ListItem', default: '—', description: 'Itens.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
  ]),
}
export default doc
