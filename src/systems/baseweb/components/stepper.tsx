import { useState } from 'react'
import { Stepper, type StepperProps } from 'baseui/stepper'
import { flag, jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState(1)
  return <Stepper value={value} setValue={setValue} minValue={Number(values.minValue)} maxValue={Number(values.maxValue)} disabled={values.disabled as boolean} />
}

const doc: ComponentDoc = {
  controls: [range('minValue', 'Mínimo', 0, [0, 2, 1]), range('maxValue', 'Máximo', 6, [2, 10, 1]), bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Menos e mais para ajustar uma quantidade pequena, como passageiros ou itens do pedido." tips={['Defina limites claros.', 'Para números grandes, use um campo.']} />,
  code: (v) =>
    example({
      from: 'stepper',
      imports: ['Stepper'],
      extraImports: [useStateImport],
      setup: [state('value', '1')],
      body: jsx('Stepper', [{ text: 'value={value}' }, { text: 'setValue={setValue}' }, num('minValue', v.minValue, 0), num('maxValue', v.maxValue), flag('disabled', v.disabled)]),
    }),
  props: propTable<StepperProps>()([
    { name: 'value', type: 'number', default: 'obrigatório', description: 'Quantidade.' },
    { name: 'setValue', type: '(n) => void', default: 'obrigatório', description: 'Mudança.' },
    { name: 'minValue', type: 'number', default: '—', description: 'Mínimo.' },
    { name: 'maxValue', type: 'number', default: '—', description: 'Máximo.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
