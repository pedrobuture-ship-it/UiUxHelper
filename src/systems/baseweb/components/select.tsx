import { useState } from 'react'
import { Select, type SelectProps, type Value } from 'baseui/select'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

const options = [
  { id: 'x', label: 'UberX' },
  { id: 'comfort', label: 'Comfort' },
  { id: 'black', label: 'Black' },
  { id: 'moto', label: 'Moto' },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<Value>([])
  return (
    <div style={{ width: 300, minHeight: 200 }}>
      <Select
        aria-label="Categoria"
        options={options}
        value={value}
        onChange={(params) => setValue(params.value)}
        placeholder={String(values.placeholder)}
        type={values.type as SelectProps['type']}
        size={values.size as SelectProps['size']}
        multi={values.multi as boolean}
        creatable={values.creatable as boolean}
        disabled={values.disabled as boolean}
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Dica no campo', 'Escolha a categoria'),
    choice('type', 'Modo', 'select', [['select', 'Lista'], ['search', 'Busca', 'Começa vazio e mostra ao digitar.']]),
    fieldSize,
    validation,
    bool('multi', 'Várias escolhas'),
    bool('creatable', 'Criar novas'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.multi)} values={values} />,
  Usage: () => <Usage intro="Select escolhe em uma lista, com filtro por digitação. Para poucas opções, um grupo de rádios mostra tudo de uma vez." tips={['value é sempre uma lista, mesmo com escolha única.', 'Ordene de um jeito que a pessoa adivinhe.']} />,
  code: (v) =>
    example({
      from: 'select',
      imports: ['Select', 'type Value'],
      extraImports: [useStateImport],
      setup: [state('value', '[]', 'Value')],
      body: jsx('Select', [
        { text: "options={[{ id: 'x', label: 'UberX' }, { id: 'black', label: 'Black' }]}" },
        { text: 'value={value}' },
        { text: 'onChange={(params) => setValue(params.value)}' },
        str('placeholder', v.placeholder, ''),
        str('type', v.type, 'select'),
        str('size', v.size, 'default'),
        v.status !== 'none' && { key: 'status', text: String(v.status) },
        flag('multi', v.multi),
        flag('creatable', v.creatable),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<SelectProps>()([
    { name: 'options', type: 'Option[]', default: '[]', description: 'Itens com id e label.' },
    { name: 'value', type: 'Option[]', default: '[]', description: 'Escolhidos.' },
    { name: 'onChange', type: '({ value, option, type }) => void', default: '—', description: 'Mudança.' },
    { name: 'multi', type: 'boolean', default: 'false', description: 'Várias escolhas.' },
    { name: 'type', type: "'select' | 'search'", default: "'select'", description: 'Modo.' },
    { name: 'creatable', type: 'boolean', default: 'false', description: 'Aceita valor novo.' },
    { name: 'clearable', type: 'boolean', default: 'true', description: 'Botão de limpar.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Espera das opções.' },
  ]),
}
export default doc
