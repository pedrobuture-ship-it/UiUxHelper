import { useState } from 'react'
import { arrayMove, arrayRemove, List, type ListProps } from 'baseui/dnd-list'
import { flag, jsx, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

const initial = ['Buscar Ana', 'Passar no mercado', 'Chegar em casa']

function Demo({ values }: { values: Values }) {
  const [items, setItems] = useState(initial)
  return (
    <div style={{ width: 320 }}>
      <List items={items} removable={values.removable as boolean} onChange={({ oldIndex, newIndex }) => setItems(newIndex === -1 ? arrayRemove(items, oldIndex) : arrayMove(items, oldIndex, newIndex))} />
      {items.length < initial.length && (
        <button type="button" className="again" onClick={() => setItems(initial)}>
          Restaurar
        </button>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('removable', 'Removível')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Lista que a pessoa reordena arrastando, como as paradas de uma viagem." tips={['Pelo teclado: espaço pega o item, as setas movem, espaço solta.', 'Salve a nova ordem na hora ou deixe claro que falta salvar.']} />,
  code: (v) =>
    example({
      from: 'dnd-list',
      imports: v.removable ? ['arrayMove', 'arrayRemove', 'List'] : ['arrayMove', 'List'],
      extraImports: [useStateImport],
      setup: [state('items', "['Buscar Ana', 'Chegar em casa']")],
      body: jsx('List', [
        { text: 'items={items}' },
        flag('removable', v.removable),
        {
          key: 'removable',
          text: v.removable
            ? 'onChange={({ oldIndex, newIndex }) => setItems(newIndex === -1 ? arrayRemove(items, oldIndex) : arrayMove(items, oldIndex, newIndex))}'
            : 'onChange={({ oldIndex, newIndex }) => setItems(arrayMove(items, oldIndex, newIndex))}',
        },
      ]),
    }),
  props: propTable<ListProps>()([
    { name: 'items', type: 'nó[]', default: '[]', description: 'Os itens.' },
    { name: 'onChange', type: '({ oldIndex, newIndex }) => void', default: '—', description: 'Movimento. newIndex -1 é remoção.' },
    { name: 'removable', type: 'boolean', default: 'false', description: 'Botão de remover.' },
    { name: 'removableByMove', type: 'boolean', default: 'false', description: 'Remove ao arrastar para fora.' },
  ]),
}
export default doc
