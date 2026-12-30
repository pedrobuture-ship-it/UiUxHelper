import { useState } from 'react'
import { DateRangeInput, type DateRangeInputProps } from '@astryxdesign/core/DateRangeInput'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

type Range = DateRangeInputProps['value']

const presets = [
  { label: 'Primeira semana de março', getRange: () => ({ start: '2027-03-01' as const, end: '2027-03-07' as const }) },
  { label: 'Março inteiro', getRange: () => ({ start: '2027-03-01' as const, end: '2027-03-31' as const }) },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<Range>({ start: '2027-03-08', end: '2027-03-12' })
  return (
    <div className="ax-wide">
      <DateRangeInput
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        presets={values.presets ? presets : undefined}
        maxRangeSpan={Number(values.maxRangeSpan) || undefined}
        hasClear={values.hasClear as boolean}
        placeholder="Escolha o período"
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Período da viagem'),
    sizes(),
    range('maxRangeSpan', 'Máximo de dias', 0, [0, 30, 1], { hint: '0 = sem limite.' }),
    bool('presets', 'Atalhos prontos', false),
    bool('hasClear', 'Botão de limpar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>DateRangeInput escolhe <b>começo e fim</b> num calendário de dois meses.</>}
      sections={[
        {
          title: 'Um campo ou dois',
          good: { caption: 'O período é uma coisa só.', node: <DateRangeInput label="Hospedagem" value={{ start: '2027-07-10', end: '2027-07-14' }} onChange={() => {}} /> },
          bad: { caption: 'Para uma única data, DateInput.', node: <DateRangeInput label="Nascimento" value={null} onChange={() => {}} /> },
        },
      ]}
      tips={['Atalhos ajudam em relatórios: semana, mês, trimestre.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DateRangeInput'],
      extraImports: [useStateImport, "import type { DateRange } from '@astryxdesign/core/Calendar'"],
      setup: [
        'const [value, setValue] = useState<DateRange | null>(null)',
        '',
      ],
      body: jsx('DateRangeInput', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        !!v.presets && line("presets={[{ label: 'Março', getRange: () => ({ start: '2027-03-01', end: '2027-03-31' }) }]}", 'presets'),
        num('maxRangeSpan', v.maxRangeSpan, 0),
        v.size !== 'md' && line(`size="${v.size}"`, 'size'),
        !v.hasClear ? line('hasClear={false}', 'hasClear') : flag('hasClear', false),
      ]),
    }),
  props: propTable<DateRangeInputProps>()([
    ...fieldDocs,
    { name: 'value', type: '{ start, end } | null', default: '—', description: 'Período escolhido.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado ao mudar; null ao limpar.' },
    { name: 'min', type: "'AAAA-MM-DD'", default: '—', description: 'Primeira data permitida.' },
    { name: 'max', type: "'AAAA-MM-DD'", default: '—', description: 'Última data permitida.' },
    { name: 'minRangeSpan', type: 'number', default: '—', description: 'Mínimo de dias, contando as pontas.' },
    { name: 'maxRangeSpan', type: 'number', default: '—', description: 'Máximo de dias, contando as pontas.' },
    { name: 'presets', type: '{ label, getRange }[]', default: '—', description: 'Atalhos de período.' },
    { name: 'hasClear', type: 'boolean', default: 'true', description: 'Botão para limpar.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
