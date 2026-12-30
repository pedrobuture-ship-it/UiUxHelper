import { useState } from 'react'
import Calendar, { type CalendarProps } from '@cloudscape-design/components/calendar'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <Calendar
      value={value}
      onChange={({ detail }) => setValue(detail.value)}
      granularity={values.granularity as CalendarProps['granularity']}
      startOfWeek={Number(values.startOfWeek)}
      locale="pt-BR"
      ariaLabel="Data da manutenção"
      isDateEnabled={values.weekdays ? (date) => date.getDay() !== 0 && date.getDay() !== 6 : undefined}
      dateDisabledReason={values.weekdays ? () => 'Sem manutenção no fim de semana.' : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('granularity', 'Precisão', 'day', [
      ['day', 'Dia'],
      ['month', 'Mês'],
    ]),
    choice('startOfWeek', 'Semana começa em', '0', [
      ['0', 'Domingo'],
      ['1', 'Segunda'],
    ]),
    bool('weekdays', 'Só dias úteis', false, { prop: 'isDateEnabled' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Calendário <b>sempre aberto</b>. Use só quando o Date picker não servir, e junto de um Date input para quem prefere
          digitar.
        </>
      }
      sections={[
        {
          title: 'Datas bloqueadas',
          good: { caption: 'O motivo aparece ao passar sobre o dia.', node: <Demo values={{ granularity: 'day', startOfWeek: '0', weekdays: true }} /> },
          bad: { caption: 'Mês quando se precisa de um dia.', node: <Demo values={{ granularity: 'month', startOfWeek: '0' }} /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Calendar'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: jsx('Calendar', [
        { text: 'value={value}' },
        { text: 'onChange={({ detail }) => setValue(detail.value)}' },
        str('granularity', v.granularity, 'day'),
        { key: 'startOfWeek', text: `startOfWeek={${v.startOfWeek}}` },
        { text: 'locale="pt-BR"' },
        { text: 'ariaLabel="Data da manutenção"' },
        on('weekdays', v.weekdays, 'isDateEnabled={(date) => date.getDay() !== 0 && date.getDay() !== 6}'),
      ]),
    }),
  props: propTable<CalendarProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Data no formato ISO.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Dia escolhido.' },
    { name: 'granularity', type: "'day' | 'month'", default: "'day'", description: 'Dias ou meses.' },
    { name: 'startOfWeek', type: 'number', default: '—', description: 'Primeiro dia da semana.' },
    { name: 'locale', type: 'string', default: "''", description: 'Idioma.' },
    { name: 'isDateEnabled', type: '(date) => boolean', default: '() => true', description: 'Bloqueia datas.' },
    { name: 'dateDisabledReason', type: '(date) => string', default: '—', description: 'Explica o bloqueio.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome para o leitor de tela.' },
  ]),
}

export default doc
