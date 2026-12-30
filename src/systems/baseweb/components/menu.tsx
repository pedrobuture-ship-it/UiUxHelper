import { useState } from 'react'
import { StatefulMenu, type StatefulContainerProps } from 'baseui/menu'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = (values: Values) => {
  const actions = [{ label: 'Repetir viagem' }, { label: 'Baixar recibo' }, { label: 'Cancelar', disabled: values.disabled as boolean }]
  return values.grouped ? { __ungrouped: [], Viagem: actions, Ajuda: [{ label: 'Relatar problema' }] } : actions
}

function Demo({ values }: { values: Values }) {
  const [chosen, setChosen] = useState('')
  return (
    <div style={{ width: 240 }}>
      <StatefulMenu items={items(values)} onItemSelect={({ item }) => setChosen(item.label)} />
      <p role="status" style={{ textAlign: 'center' }}>{chosen ? `Escolhido: ${chosen}` : 'Escolha um item.'}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('grouped', 'Agrupar', false, { prop: 'items' }), bool('disabled', 'Desativar um item')],
  Preview: ({ values }) => <Demo key={String(values.grouped)} values={values} />,
  Usage: () => <Usage intro="Lista de ações ou opções, com navegação pelas setas. Costuma abrir dentro de um Popover." tips={['Comece cada ação por um verbo.', 'Agrupe quando houver mais de sete itens.', 'Para escolher um valor de formulário, use Select.']} />,
  code: (v) =>
    example({
      from: 'menu',
      imports: ['StatefulMenu'],
      body: [
        line('<StatefulMenu'),
        line('  onItemSelect={({ item }) => console.log(item.label)}'),
        { key: 'grouped', text: v.grouped ? '  items={{' : '  items={[' },
        ...(v.grouped ? [{ key: 'grouped', text: '    __ungrouped: [],' }, { key: 'grouped', text: '    Viagem: [' }] : []),
        line(`${v.grouped ? '  ' : ''}    { label: 'Repetir viagem' },`),
        { key: 'disabled', text: `${v.grouped ? '  ' : ''}    { label: 'Cancelar'${v.disabled ? ', disabled: true' : ''} },` },
        ...(v.grouped ? [{ key: 'grouped', text: '    ],' }, { key: 'grouped', text: "    Ajuda: [{ label: 'Relatar problema' }]," }] : []),
        { key: 'grouped', text: v.grouped ? '  }}' : '  ]}' },
        line('/>'),
      ],
    }),
  props: propTable<Partial<StatefulContainerProps>>()([
    { name: 'items', type: 'Item[] | grupos', default: 'obrigatório', description: 'Itens com label, ou um objeto com um grupo por chave.' },
    { name: 'onItemSelect', type: '({ item, event }) => void', default: '—', description: 'Escolha.' },
    { name: 'initialState', type: 'objeto', default: '—', description: 'Item destacado ao abrir.' },
  ]),
}
export default doc
