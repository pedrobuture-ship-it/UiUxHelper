import { useState } from 'react'
import DateRangePicker, { type DateRangePickerProps } from '@cloudscape-design/components/date-range-picker'
import { line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, opt, useStateImport } from '../kit'

const relative: DateRangePickerProps.RelativeOption[] = [
  { key: 'last-15-min', amount: 15, unit: 'minute', type: 'relative' },
  { key: 'last-1-hour', amount: 1, unit: 'hour', type: 'relative' },
  { key: 'last-7-days', amount: 7, unit: 'day', type: 'relative' },
]

const validate = (range: DateRangePickerProps.Value | null): DateRangePickerProps.ValidationResult =>
  range ? { valid: true } : { valid: false, errorMessage: 'Escolha um intervalo.' }

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<DateRangePickerProps.Value | null>(null)
  return (
    <div className="cs-field">
      <DateRangePicker
        key={String(values.dateOnly)}
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        relativeOptions={relative}
        isValidRange={validate}
        rangeSelectorMode={values.mode as DateRangePickerProps['rangeSelectorMode']}
        dateOnly={values.dateOnly as boolean}
        granularity={values.month ? 'month' : 'day'}
        showClearButton={values.clear as boolean}
        placeholder={opt(values.placeholder)}
        absoluteFormat={values.long ? 'long-localized' : 'iso'}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
        expandToViewport
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Tipos de intervalo', 'default', [
      ['default', 'Os dois', 'Relativo e absoluto.'],
      ['absolute-only', 'Absoluto', 'Datas exatas no calendário.'],
      ['relative-only', 'Relativo', 'Últimos minutos, horas, dias.'],
    ], { prop: 'rangeSelectorMode' }),
    txt('placeholder', 'Texto sem escolha', 'Filtrar por período'),
    bool('dateOnly', 'Só datas, sem hora'),
    bool('month', 'Por mês', false, { prop: 'granularity' }),
    bool('long', 'Datas por extenso', false, { prop: 'absoluteFormat' }),
    bool('clear', 'Botão de limpar', true, { prop: 'showClearButton' }),
    bool('disabled', 'Desativado'),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>intervalo</b> de tempo, muito usado para filtrar tabelas e gráficos. Se os dados já têm um período padrão,
          mostre-o no campo.
        </>
      }
      sections={[
        {
          title: 'Modos',
          good: { caption: 'Ofereça só os modos que fazem sentido.', node: <Demo values={{ mode: 'relative-only', placeholder: 'Período das métricas', clear: true }} /> },
          bad: { caption: 'Sem texto, não se sabe o que será filtrado.', node: <Demo values={{ mode: 'default' }} /> },
        },
      ]}
      tips={['Se os dois modos valem para o caso, ofereça os dois.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DateRangePicker'],
      extraImports: [useStateImport, "import type { DateRangePickerProps } from '@cloudscape-design/components/date-range-picker'"],
      setup: [line('const [value, setValue] = useState<DateRangePickerProps.Value | null>(null)'), line('')],
      body: [
        '<DateRangePicker',
        '  value={value}',
        '  onChange={({ detail }) => setValue(detail.value)}',
        "  relativeOptions={[{ key: 'last-7-days', amount: 7, unit: 'day', type: 'relative' }]}",
        "  isValidRange={(range) => (range ? { valid: true } : { valid: false, errorMessage: 'Escolha um intervalo.' })}",
        on('mode', v.mode !== 'default', `  rangeSelectorMode="${v.mode}"`),
        on('placeholder', v.placeholder, `  placeholder={${JSON.stringify(v.placeholder)}}`),
        on('dateOnly', v.dateOnly, '  dateOnly'),
        on('month', v.month, '  granularity="month"'),
        on('long', v.long, '  absoluteFormat="long-localized"'),
        on('clear', !v.clear, '  showClearButton={false}'),
        on('disabled', v.disabled, '  disabled'),
        on('readOnly', v.readOnly, '  readOnly'),
        '/>',
      ],
    }),
  props: propTable<DateRangePickerProps>()([
    { name: 'value', type: 'AbsoluteValue | RelativeValue | null', default: '—', description: 'Intervalo escolhido.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Ao aplicar.' },
    { name: 'relativeOptions', type: 'ReadonlyArray<RelativeOption>', default: '[]', description: 'Atalhos relativos.' },
    { name: 'isValidRange', type: '(value) => ValidationResult', default: '—', description: 'Valida antes de aplicar.' },
    { name: 'rangeSelectorMode', type: "'default' | 'absolute-only' | 'relative-only'", default: "'default'", description: 'Modos disponíveis.' },
    { name: 'dateOnly', type: 'boolean', default: 'false', description: 'Sem hora.' },
    { name: 'granularity', type: "'day' | 'month'", default: "'day'", description: 'Dias ou meses.' },
    { name: 'absoluteFormat', type: "'iso' | 'slashed' | 'long-localized'", default: "'iso'", description: 'Texto do intervalo absoluto.' },
    { name: 'showClearButton', type: 'boolean', default: 'true', description: 'Botão de limpar.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto sem escolha.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
  ]),
}

export default doc
