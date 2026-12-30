import { useState } from 'react'
import { Textarea, type TextareaProps } from 'baseui/textarea'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <div style={{ width: 320 }}>
      <Textarea
        aria-label="Observação"
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        placeholder={String(values.placeholder)}
        rows={Number(values.rows)}
        size={values.size as 'default'}
        disabled={values.disabled as boolean}
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [txt('placeholder', 'Dica no campo', 'Algum recado para o motorista?'), range('rows', 'Linhas', 3, [2, 8, 1]), fieldSize, validation, bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Campo de várias linhas, para recados e descrições." tips={['A altura inicial sugere o quanto escrever.', 'Se houver limite, mostre o contador no FormControl.']} />,
  code: (v) =>
    example({
      from: 'textarea',
      imports: ['Textarea'],
      extraImports: [useStateImport],
      setup: [state('value', "''")],
      body: jsx('Textarea', [{ text: 'value={value}' }, { text: 'onChange={(e) => setValue(e.currentTarget.value)}' }, str('placeholder', v.placeholder, ''), num('rows', v.rows, 3), str('size', v.size, 'default'), v.status !== 'none' && { key: 'status', text: String(v.status) }, flag('disabled', v.disabled)]),
    }),
  props: propTable<TextareaProps>()([
    { name: 'rows', type: 'number', default: '3', description: 'Linhas visíveis.' },
    { name: 'resize', type: 'CSS resize', default: "'none'", description: 'Permite esticar.' },
    { name: 'maxLength', type: 'number', default: '—', description: 'Limite de caracteres.' },
  ]),
}
export default doc
