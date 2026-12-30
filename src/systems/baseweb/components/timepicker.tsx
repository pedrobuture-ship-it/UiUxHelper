import { useState } from 'react'
import { TimePicker, type TimePickerProps } from 'baseui/timepicker'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [time, setTime] = useState<Date | null>(null)
  return (
    <div style={{ width: 220, minHeight: 240 }}>
      <TimePicker
        value={time}
        onChange={(t) => setTime(t)}
        format={values.format as TimePickerProps<Date>['format']}
        step={Number(values.step)}
        creatable={values.creatable as boolean}
        size={values.size as TimePickerProps<Date>['size']}
        disabled={values.disabled as boolean}
        placeholder="Horário"
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('format', 'Relógio', '24', [['12', '12 h'], ['24', '24 h']]),
    choice('step', 'Intervalo', '900', [['900', '15 min'], ['1800', '30 min'], ['3600', '1 h']], { hint: 'Em segundos.' }),
    fieldSize,
    validation,
    bool('creatable', 'Aceitar outro horário'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.format}-${values.step}`} values={values} />,
  Usage: () => <Usage intro="Escolhe um horário numa lista de intervalos fixos." tips={['No Brasil, o relógio de 24 h é o mais natural.', 'Para horários quebrados, ligue creatable.']} />,
  code: (v) =>
    example({
      from: 'timepicker',
      imports: ['TimePicker'],
      extraImports: [useStateImport],
      setup: [state('time', 'null', 'Date | null')],
      body: jsx('TimePicker', [{ text: 'value={time}' }, { text: 'onChange={(t) => setTime(t)}' }, str('format', v.format, '12'), num('step', v.step, 900), str('size', v.size, 'default'), v.status !== 'none' && { key: 'status', text: String(v.status) }, flag('creatable', v.creatable), flag('disabled', v.disabled)]),
    }),
  props: propTable<TimePickerProps<Date>>()([
    { name: 'value', type: 'Date | null', default: 'null', description: 'Horário.' },
    { name: 'onChange', type: '(horário) => void', default: '—', description: 'Mudança.' },
    { name: 'format', type: "'12' | '24'", default: "'12'", description: 'Relógio.' },
    { name: 'step', type: 'number', default: '900', description: 'Intervalo em segundos.' },
    { name: 'creatable', type: 'boolean', default: 'false', description: 'Aceita horário fora da lista.' },
  ]),
}
export default doc
