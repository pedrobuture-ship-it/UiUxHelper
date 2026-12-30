import { useState } from 'react'
import { PinCode, type PinCodeProps } from 'baseui/pin-code'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [digits, setDigits] = useState(() => Array<string>(Number(values.length)).fill(''))
  return (
    <PinCode values={digits} onChange={(e) => setDigits(e.values)} size={values.size as PinCodeProps['size']} mask={values.mask as boolean} disabled={values.disabled as boolean} {...status(values.status)} />
  )
}

const doc: ComponentDoc = {
  controls: [choice('length', 'Dígitos', '4', [['4', '4'], ['6', '6']], { prop: 'values' }), fieldSize, validation, bool('mask', 'Esconder dígitos'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo key={String(values.length)} values={values} />,
  Usage: () => <Usage intro="Código curto digitado uma casa por vez, como o de confirmação enviado ao celular." tips={['Aceite colar o código inteiro.', 'Diga para onde o código foi enviado e como pedir outro.']} />,
  code: (v) =>
    example({
      from: 'pin-code',
      imports: ['PinCode'],
      extraImports: [useStateImport],
      setup: [{ ...state('values', JSON.stringify(Array(Number(v.length)).fill('')).replaceAll('"', "'")), key: 'length' }],
      body: jsx('PinCode', [{ text: 'values={values}' }, { text: 'onChange={(e) => setValues(e.values)}' }, str('size', v.size, 'default'), v.status !== 'none' && { key: 'status', text: String(v.status) }, flag('mask', v.mask), flag('disabled', v.disabled)]),
    }),
  props: propTable<PinCodeProps>()([
    { name: 'values', type: 'string[]', default: 'obrigatório', description: 'Um item por casa.' },
    { name: 'onChange', type: '({ values }) => void', default: '—', description: 'Mudança.' },
    { name: 'mask', type: 'boolean | string', default: 'false', description: 'Esconde o que foi digitado.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Tamanho.' },
  ]),
}
export default doc
