import { useState } from 'react'
import { Calendar, type CalendarProps, type DateRange, type ISODateString } from '@astryxdesign/core/Calendar'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const weekdays = (date: Date) => date.getDay() !== 0 && date.getDay() !== 6

function Demo({ values }: { values: Values }) {
  const [one, setOne] = useState<ISODateString>('2027-03-15')
  const [two, setTwo] = useState<DateRange>({ start: '2027-03-08', end: '2027-03-12' })
  const common = {
    numberOfMonths: Number(values.numberOfMonths) as 1 | 2,
    weekStartsOn: values.weekStartsOn === 'mon' ? ('mon' as const) : ('sun' as const),
    hasWeekNumbers: values.hasWeekNumbers as boolean,
    hasOutsideDays: values.hasOutsideDays as boolean,
    dateConstraints: values.weekdays ? [weekdays] : undefined,
  }
  return values.mode === 'range' ? <Calendar {...common} mode="range" value={two} onChange={setTwo} /> : <Calendar {...common} value={one} onChange={(v: ISODateString) => setOne(v)} />
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Seleção', 'single', [['single', 'Uma data'], ['range', 'Período']]),
    choice('numberOfMonths', 'Meses', '1', [['1', '1'], ['2', '2']]),
    choice('weekStartsOn', 'Semana começa', 'sun', [['sun', 'Domingo'], ['mon', 'Segunda']]),
    bool('hasOutsideDays', 'Dias dos meses vizinhos', true),
    bool('hasWeekNumbers', 'Número da semana'),
    bool('weekdays', 'Só dias úteis', false, { prop: 'dateConstraints' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Calendar é a <b>grade do mês sempre aberta</b>, para quando escolher a data é o centro da tela.</>}
      sections={[
        {
          title: 'Aberto ou no campo',
          good: { caption: 'Numa reserva, o calendário é a tarefa.', node: <Calendar value="2027-03-15" onChange={() => {}} /> },
          bad: { caption: 'Data de nascimento num calendário aberto obriga a voltar anos: use DateInput.', node: <Calendar value="1990-05-20" onChange={() => {}} /> },
        },
      ]}
      tips={['Setas andam pelos dias, como numa grade.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Calendar'],
      extraImports: [useStateImport, v.mode === 'range' ? "import type { DateRange } from '@astryxdesign/core/Calendar'" : "import type { ISODateString } from '@astryxdesign/core/Calendar'"],
      setup: [
        line(v.mode === 'range' ? "const [value, setValue] = useState<DateRange>({ start: '2027-03-08', end: '2027-03-12' })" : "const [value, setValue] = useState<ISODateString>('2027-03-15')", 'mode'),
        '',
      ],
      body: jsx('Calendar', [
        str('mode', v.mode, 'single'),
        line('value={value}'),
        line('onChange={setValue}'),
        num('numberOfMonths', v.numberOfMonths, 1),
        str('weekStartsOn', v.weekStartsOn, 'sun'),
        !v.hasOutsideDays && line('hasOutsideDays={false}', 'hasOutsideDays'),
        flag('hasWeekNumbers', v.hasWeekNumbers),
        flag('weekdays', v.weekdays, 'dateConstraints={[(d: Date) => d.getDay() !== 0 && d.getDay() !== 6]}'),
      ]),
    }),
  props: propTable<CalendarProps>()([
    { name: 'mode', type: "'single' | 'range'", default: "'single'", description: 'Uma data ou um período.' },
    { name: 'value', type: "'AAAA-MM-DD' | { start, end }", default: '—', description: 'Seleção controlada.' },
    { name: 'onChange', type: '(value, date?) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'numberOfMonths', type: '1 | 2', default: '1', description: 'Meses à vista.' },
    { name: 'weekStartsOn', type: "0…6 | 'sun'…'sat'", default: '0', description: 'Primeiro dia da semana.' },
    { name: 'hasOutsideDays', type: 'boolean', default: 'true', description: 'Dias dos meses vizinhos.' },
    { name: 'hasWeekNumbers', type: 'boolean', default: 'false', description: 'Semana ISO 8601.' },
    { name: 'min', type: "'AAAA-MM-DD'", default: '—', description: 'Primeira data.' },
    { name: 'max', type: "'AAAA-MM-DD'", default: '—', description: 'Última data.' },
    { name: 'dateConstraints', type: '((date: Date) => boolean)[]', default: '—', description: 'Regras para bloquear dias.' },
  ]),
}

export default doc
