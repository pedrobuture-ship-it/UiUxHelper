import { Button, ContainedList, ContainedListItem, Search, type ContainedListProps } from '@carbon/react'
import { TrashCan } from '@carbon/icons-react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [people, setPeople] = useState(['Ana Lima', 'Bruno Sá', 'Carla Reis'])
  const [query, setQuery] = useState('')
  const shown = people.filter((p) => p.toLowerCase().includes(query.toLowerCase()))
  return (
    <div style={{ width: 320, textAlign: 'left' }}>
      <ContainedList label={String(values.label)} kind={values.kind as ContainedListProps['kind']} size={values.size as 'md'} isInset={values.isInset as boolean}>
        {values.search ? <Search labelText="Filtrar" placeholder="Filtrar" value={query} onChange={(e) => setQuery(e.target.value)} closeButtonLabelText="Limpar" /> : <></>}
        {shown.map((p) => (
          <ContainedListItem key={p} action={values.actions ? <Button kind="ghost" size="sm" hasIconOnly renderIcon={TrashCan} iconDescription={`Remover ${p}`} onClick={() => setPeople((l) => l.filter((x) => x !== p))} /> : undefined}>
            {p}
          </ContainedListItem>
        ))}
      </ContainedList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Título', 'Equipe'),
    choice('kind', 'Estilo', 'on-page', [['on-page', 'Na página', 'Lista que faz parte do conteúdo.'], ['disclosed', 'Em painel', 'Dentro de popovers e painéis.']]),
    choice('size', 'Altura', 'lg', ['sm', 'md', 'lg', 'xl']),
    bool('isInset', 'Linhas recuadas'),
    bool('actions', 'Ação por linha', true, { prop: false }),
    bool('search', 'Com filtro', false, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Lista de itens relacionados numa área delimitada, com título, ações por linha e filtro." tips={['Para dados com várias colunas, use DataTable.', 'Ações destrutivas pedem como desfazer ou confirmar.']} />,
  code: (v) => example({ imports: ['ContainedList', 'ContainedListItem', ...(v.actions ? ['Button'] : [])], body: jsx('ContainedList', [str('label', v.label), str('kind', v.kind, 'on-page'), str('size', v.size, 'lg'), v.isInset ? { key: 'isInset', text: 'isInset' } : false], [v.actions ? line('<ContainedListItem action={<Button kind="ghost" size="sm">Remover</Button>}>Ana Lima</ContainedListItem>', 'actions') : line('<ContainedListItem>Ana Lima</ContainedListItem>', 'actions')]) }),
  props: propTable<ContainedListProps>()([
    { name: 'label', type: 'string | ReactNode', default: 'obrigatório', description: 'Título da lista.' },
    { name: 'kind', type: "'on-page' | 'disclosed'", default: "'on-page'", description: 'Contexto de uso.' },
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'lg'", description: 'Altura das linhas.' },
    { name: 'isInset', type: 'boolean', default: 'false', description: 'Divisórias recuadas.' },
    { name: 'action', type: 'ReactNode', default: '—', description: 'Ação no cabeçalho.' },
  ]),
}
export default doc
