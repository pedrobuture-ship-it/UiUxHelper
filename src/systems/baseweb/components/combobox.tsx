import { useState } from 'react'
import { Combobox, type ComboboxProps } from 'baseui/combobox'
import { flag, jsx, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

const cities = ['Belém', 'Belo Horizonte', 'Brasília', 'Curitiba', 'Fortaleza', 'Porto Alegre', 'Recife', 'Rio de Janeiro', 'Salvador', 'São Paulo']

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const found = cities.filter((c) => c.toLowerCase().includes(value.toLowerCase()))
  return (
    <div style={{ width: 300, minHeight: 220 }}>
      <Combobox
        name="cidade"
        value={value}
        onChange={(next) => setValue(next)}
        options={found}
        mapOptionToString={(option: string) => option}
        size={values.size as 'default'}
        autocomplete={values.autocomplete as boolean}
        clearable={values.clearable as boolean}
        disabled={values.disabled as boolean}
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [fieldSize, validation, bool('autocomplete', 'Completar ao navegar', true), bool('clearable', 'Botão de limpar', true), bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Combobox é um campo de texto com sugestões: a pessoa pode escolher uma ou digitar qualquer coisa." tips={['Se o valor precisa estar na lista, use o Select.', 'Quem filtra as opções é o seu código.']} />,
  code: (v) =>
    example({
      from: 'combobox',
      imports: ['Combobox'],
      extraImports: [useStateImport],
      setup: [state('value', "''")],
      body: jsx('Combobox', [
        { text: 'value={value}' },
        { text: 'onChange={(next) => setValue(next)}' },
        { text: "options={['Recife', 'Salvador']}" },
        { text: 'mapOptionToString={(option: string) => option}' },
        str('size', v.size, 'default'),
        v.status !== 'none' && { key: 'status', text: String(v.status) },
        flag('autocomplete', v.autocomplete),
        flag('clearable', v.clearable),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<ComboboxProps<string>>()([
    { name: 'value', type: 'string', default: 'obrigatório', description: 'Texto do campo.' },
    { name: 'onChange', type: '(texto, opção) => void', default: 'obrigatório', description: 'Mudança.' },
    { name: 'options', type: 'T[]', default: 'obrigatório', description: 'Sugestões.' },
    { name: 'mapOptionToString', type: '(opção) => string', default: 'obrigatório', description: 'Texto de cada sugestão.' },
    { name: 'autocomplete', type: 'boolean', default: 'true', description: 'Preenche ao navegar.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Apaga com um clique.' },
  ]),
}
export default doc
