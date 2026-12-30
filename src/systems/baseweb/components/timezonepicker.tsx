import { useState } from 'react'
import { TimezonePicker, type TimezonePickerProps } from 'baseui/timezonepicker'
import { flag, jsx, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [zone, setZone] = useState<string | null>('America/Sao_Paulo')
  return (
    <div style={{ width: 320, minHeight: 240 }}>
      <TimezonePicker overrides={{ Select: { props: { overrides: { Dropdown: { style: { maxHeight: '200px' } } } } } }} value={zone} onChange={(z) => setZone(z?.id ?? null)} size={values.size as TimezonePickerProps['size']} disabled={values.disabled as boolean} {...status(values.status)} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [fieldSize, validation, bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Lista de fusos horários com o deslocamento de cada um na data escolhida." tips={['Sugira o fuso do aparelho.', 'Guarde o nome IANA, como America/Sao_Paulo, e não o deslocamento.']} />,
  code: (v) =>
    example({
      from: 'timezonepicker',
      imports: ['TimezonePicker'],
      extraImports: [useStateImport],
      setup: [state('zone', "'America/Sao_Paulo'", 'string | null')],
      body: jsx('TimezonePicker', [{ text: 'value={zone}' }, { text: 'onChange={(z) => setZone(z?.id ?? null)}' }, str('size', v.size, 'default'), v.status !== 'none' && { key: 'status', text: String(v.status) }, flag('disabled', v.disabled)]),
    }),
  props: propTable<TimezonePickerProps>()([
    { name: 'value', type: 'string | null', default: '—', description: 'Nome IANA.' },
    { name: 'onChange', type: '(fuso) => void', default: '—', description: 'Mudança.' },
    { name: 'date', type: 'Date', default: 'agora', description: 'Data usada para o horário de verão.' },
  ]),
}
export default doc
