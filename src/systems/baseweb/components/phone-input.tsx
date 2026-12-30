import { useState } from 'react'
import { COUNTRIES, PhoneInput, type Country, type PhoneInputProps } from 'baseui/phone-input'
import { flag, jsx, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [country, setCountry] = useState<Country>(COUNTRIES.BR)
  const [text, setText] = useState('')
  return (
    <div style={{ width: 320, minHeight: 240 }}>
      <PhoneInput
        aria-label="Telefone"
        country={country}
        onCountryChange={({ option }) => setCountry(option as Country)}
        text={text}
        onTextChange={(e) => setText(e.currentTarget.value)}
        placeholder="11 91234-5678"
        maxDropdownHeight="200px"
        size={values.size as PhoneInputProps['size']}
        clearable={values.clearable as boolean}
        disabled={values.disabled as boolean}
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [fieldSize, validation, bool('clearable', 'Botão de limpar'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Telefone com o código do país escolhido numa lista." tips={['Comece pelo país mais provável de quem usa.', 'Aceite espaços e traços e normalize no seu código.', 'As bandeiras são emojis; no Windows, costumam aparecer como duas letras.']} />,
  code: (v) =>
    example({
      from: 'phone-input',
      imports: ['COUNTRIES', 'PhoneInput', 'type Country'],
      extraImports: [useStateImport],
      setup: [state('country', 'COUNTRIES.BR', 'Country'), state('text', "''")],
      body: jsx('PhoneInput', [
        { text: 'country={country}' },
        { text: 'onCountryChange={({ option }) => setCountry(option as Country)}' },
        { text: 'text={text}' },
        { text: 'onTextChange={(e) => setText(e.currentTarget.value)}' },
        str('size', v.size, 'default'),
        v.status !== 'none' && { key: 'status', text: String(v.status) },
        flag('clearable', v.clearable),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<PhoneInputProps>()([
    { name: 'country', type: 'Country', default: 'obrigatório', description: 'País escolhido.' },
    { name: 'onCountryChange', type: '({ option }) => void', default: '—', description: 'Troca de país.' },
    { name: 'text', type: 'string', default: "''", description: 'Número.' },
    { name: 'onTextChange', type: '(evento) => void', default: '—', description: 'Digitação.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Altura.' },
  ]),
}
export default doc
