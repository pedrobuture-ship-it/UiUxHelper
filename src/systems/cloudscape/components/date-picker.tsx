import { useState } from 'react'
import DatePicker, { type DatePickerProps } from '@cloudscape-design/components/date-picker'
import FormField from '@cloudscape-design/components/form-field'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, on, useStateImport } from '../kit'

const weekend = (date: Date) => date.getDay() !== 0 && date.getDay() !== 6

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <Field values={values}>
      <DatePicker
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        granularity={values.granularity as DatePickerProps['granularity']}
        format={values.format as DatePickerProps['format']}
        placeholder={values.granularity === 'month' ? 'AAAA/MM' : 'AAAA/MM/DD'}
        openCalendarAriaLabel={(date) => (date ? `Escolher data, selecionada: ${date}` : 'Escolher data')}
        isDateEnabled={values.weekdays ? weekend : undefined}
        dateDisabledReason={values.weekdays ? () => 'Sem execuções no fim de semana.' : undefined}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
        expandToViewport
      />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Data de início', 'Quando a regra passa a valer.'),
    choice('granularity', 'Precisão', 'day', [
      ['day', 'Dia'],
      ['month', 'Mês'],
    ]),
    choice('format', 'Formato exibido', 'slashed', [
      ['slashed', 'Com barras'],
      ['iso', 'ISO'],
      ['long-localized', 'Por extenso'],
    ]),
    bool('weekdays', 'Só dias úteis', false, { prop: 'isDateEnabled' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma data, <b>digitada ou escolhida</b> no calendário. Junto com uma hora, use um só rótulo para os dois campos,
          com a data primeiro.
        </>
      }
      sections={[
        {
          title: 'Formato',
          good: { caption: 'O formato esperado está na regra e no campo.', node: <FormField label="Data" constraintText="Use AAAA/MM/DD."><DatePicker value="" placeholder="AAAA/MM/DD" onChange={() => {}} openCalendarAriaLabel={() => 'Escolher data'} expandToViewport /></FormField> },
          bad: { caption: 'Sem dica de formato.', node: <FormField label="Data"><DatePicker value="" onChange={() => {}} openCalendarAriaLabel={() => 'Escolher data'} expandToViewport /></FormField> },
        },
      ]}
      tips={['Explique com dateDisabledReason por que um dia não pode ser escolhido.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DatePicker', 'FormField'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: inField(
        v,
        jsx('DatePicker', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          str('granularity', v.granularity, 'day'),
          str('format', v.format, 'slashed'),
          { key: 'granularity', text: `placeholder="${v.granularity === 'month' ? 'AAAA/MM' : 'AAAA/MM/DD'}"` },
          { text: "openCalendarAriaLabel={() => 'Escolher data'}" },
          on('weekdays', v.weekdays, 'isDateEnabled={(date) => date.getDay() !== 0 && date.getDay() !== 6}'),
          on('weekdays', v.weekdays, "dateDisabledReason={() => 'Sem execuções no fim de semana.'}"),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<DatePickerProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Data no formato ISO.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Nova data.' },
    { name: 'granularity', type: "'day' | 'month'", default: "'day'", description: 'Data ou mês.' },
    { name: 'format', type: "'iso' | 'slashed' | 'long-localized'", default: "'slashed'", description: 'Como aparece.' },
    { name: 'isDateEnabled', type: '(date) => boolean', default: '—', description: 'Bloqueia datas.' },
    { name: 'dateDisabledReason', type: '(date) => string', default: '—', description: 'Explica o bloqueio.' },
    { name: 'openCalendarAriaLabel', type: '(date) => string', default: '—', description: 'Nome do botão do calendário.' },
    { name: 'startOfWeek', type: 'number', default: '—', description: 'Primeiro dia da semana (0 é domingo).' },
    { name: 'locale', type: 'string', default: '—', description: 'Idioma das datas.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
  ]),
}

export default doc
