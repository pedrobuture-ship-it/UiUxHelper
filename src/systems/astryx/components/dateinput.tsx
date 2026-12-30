import { useState } from 'react'
import { DateInput, type DateInputProps } from '@astryxdesign/core/DateInput'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

type Day = DateInputProps['value']

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<Day>('2027-03-15')
  return (
    <div className="ax-narrow">
      <DateInput
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        format={values.format as 'date_long'}
        weekStartsOn={values.weekStartsOn === 'mon' ? 'mon' : 'sun'}
        min={values.limits ? '2027-03-01' : undefined}
        max={values.limits ? '2027-03-31' : undefined}
        hasClear={values.hasClear as boolean}
        placeholder="Escolha uma data"
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Data do evento'),
    choice('format', 'Formato', 'date_long', [['date', 'Curto'], ['date_long', 'Por extenso'], ['date_weekday', 'Com dia'], ['system_date', 'ISO']]),
    choice('weekStartsOn', 'Semana começa', 'sun', [['sun', 'Domingo'], ['mon', 'Segunda']]),
    sizes(),
    bool('limits', 'Só março de 2027', false, { prop: 'min / max' }),
    bool('hasClear', 'Botão de limpar'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>DateInput deixa <b>digitar ou escolher</b> uma data no calendário. O valor é sempre no formato AAAA-MM-DD.</>}
      sections={[
        {
          title: 'Limites',
          good: { caption: 'Datas impossíveis já vêm bloqueadas e o motivo está escrito.', node: <DateInput label="Entrega" description="A partir de amanhã." value="2027-03-16" min="2027-03-16" onChange={() => {}} /> },
          bad: { caption: 'Aceitar qualquer data e reclamar depois gera retrabalho.', node: <DateInput label="Entrega" value="2020-01-01" onChange={() => {}} status={{ type: 'error', message: 'Data inválida.' }} /> },
        },
      ]}
      tips={['Para início e fim, DateRangeInput.', 'Em telas de toque o campo usa o seletor do aparelho.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DateInput'],
      extraImports: [useStateImport, "import type { ISODateString } from '@astryxdesign/core/Calendar'"],
      setup: ["const [value, setValue] = useState<ISODateString | undefined>('2027-03-15')", ''],
      body: jsx('DateInput', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        str('format', v.format, 'date_long'),
        str('weekStartsOn', v.weekStartsOn, 'sun'),
        str('size', v.size, 'md'),
        flag('limits', v.limits, 'min="2027-03-01" max="2027-03-31"'),
        flag('hasClear', v.hasClear),
      ]),
    }),
  props: propTable<DateInputProps>()([
    ...fieldDocs,
    { name: 'value', type: "'AAAA-MM-DD'", default: '—', description: 'Data escolhida.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'min', type: "'AAAA-MM-DD'", default: '—', description: 'Primeira data permitida.' },
    { name: 'max', type: "'AAAA-MM-DD'", default: '—', description: 'Última data permitida.' },
    { name: 'dateConstraints', type: '((date: Date) => boolean)[]', default: '—', description: 'Regras extras, como só dias úteis.' },
    { name: 'format', type: "'date' | 'date_long' | 'date_weekday' | 'system_date' | função", default: "'date_long'", description: 'Como a data aparece.' },
    { name: 'weekStartsOn', type: "0…6 | 'sun'…'sat'", default: '0', description: 'Primeiro dia da semana.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão para limpar.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
