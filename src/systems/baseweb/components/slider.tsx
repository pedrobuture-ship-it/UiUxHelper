import { useState } from 'react'
import { Slider, type SliderProps } from 'baseui/slider'
import { flag, jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState(values.double ? [20, 60] : [40])
  return (
    <div style={{ width: 300 }}>
      <Slider
        value={value}
        onChange={(params) => setValue(params.value)}
        step={Number(values.step)}
        marks={values.marks as boolean}
        persistentThumb={values.persistentThumb as boolean}
        disabled={values.disabled as boolean}
        valueToLabel={(n) => `R$ ${n}`}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('double', 'Intervalo', false, { prop: 'value', hint: 'Dois pontos no mesmo trilho.' }),
    range('step', 'Passo', 1, [1, 20, 1]),
    bool('marks', 'Marcas'),
    bool('persistentThumb', 'Valor sempre visível'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.double)} values={values} />,
  Usage: () => <Usage intro="Slider escolhe um número ou um intervalo quando a noção de posição importa mais que o valor exato." tips={['Para valor exato, ofereça também um campo.', 'Funciona com as setas do teclado.']} />,
  code: (v) =>
    example({
      from: 'slider',
      imports: ['Slider'],
      extraImports: [useStateImport],
      setup: [{ ...state('value', v.double ? '[20, 60]' : '[40]'), key: 'double' }],
      body: jsx('Slider', [{ text: 'value={value}' }, { text: 'onChange={(params) => setValue(params.value)}' }, num('step', v.step, 1), flag('marks', v.marks), flag('persistentThumb', v.persistentThumb), flag('disabled', v.disabled)]),
    }),
  props: propTable<SliderProps>()([
    { name: 'value', type: 'number[]', default: 'obrigatório', description: 'Um ou dois pontos.' },
    { name: 'onChange', type: '({ value }) => void', default: '—', description: 'Durante o arraste.' },
    { name: 'onFinalChange', type: '({ value }) => void', default: '—', description: 'Ao soltar.' },
    { name: 'min', type: 'number', default: '0', description: 'Mínimo.' },
    { name: 'max', type: 'number', default: '100', description: 'Máximo.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo.' },
    { name: 'marks', type: 'boolean', default: 'false', description: 'Marcas no trilho.' },
  ]),
}
export default doc
