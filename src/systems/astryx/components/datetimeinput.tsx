import { useState } from 'react'
import { DateTimeInput, type DateTimeInputProps, type ISODateTimeString } from '@astryxdesign/core/DateTimeInput'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<DateTimeInputProps['value']>('2027-03-15T14:30' as ISODateTimeString)
  return (
    <div className="ax-wide">
      <DateTimeInput
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        hourFormat={values.hourFormat as '24h'}
        timeIncrement={Number(values.timeIncrement) as 1}
        hasSeconds={values.hasSeconds as boolean}
        hasClear={values.hasClear as boolean}
        timeLabel="Hora"
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Começo da reunião'),
    choice('hourFormat', 'Relógio', '24h', [['24h', '24 horas'], ['12h', '12 horas']]),
    choice('timeIncrement', 'Passo dos minutos', '15', [['1', '1'], ['5', '5'], ['15', '15'], ['30', '30']]),
    sizes(),
    bool('hasSeconds', 'Segundos'),
    bool('hasClear', 'Botão de limpar'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>DateTimeInput junta <b>data e hora</b> num campo, com o valor no formato ISO 8601.</>}
      sections={[
        {
          title: 'Precisa das duas?',
          good: { caption: 'Um agendamento precisa de dia e hora.', node: <DateTimeInput label="Publicar em" value={'2027-04-02T09:00' as ISODateTimeString} onChange={() => {}} hourFormat="24h" timeLabel="Hora" /> },
          bad: { caption: 'Aniversário não tem hora: DateInput.', node: <DateTimeInput label="Aniversário" value={'1990-05-20T00:00' as ISODateTimeString} onChange={() => {}} hourFormat="24h" timeLabel="Hora" /> },
        },
      ]}
      tips={['Diga o fuso quando ele puder causar dúvida.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DateTimeInput'],
      extraImports: [useStateImport, "import type { ISODateTimeString } from '@astryxdesign/core/DateTimeInput'"],
      setup: ["const [value, setValue] = useState<ISODateTimeString | undefined>('2027-03-15T14:30' as ISODateTimeString)", ''],
      body: jsx('DateTimeInput', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        str('hourFormat', v.hourFormat),
        num('timeIncrement', v.timeIncrement, 1),
        str('size', v.size, 'md'),
        flag('hasSeconds', v.hasSeconds),
        flag('hasClear', v.hasClear),
        line('timeLabel="Hora"'),
      ]),
    }),
  props: propTable<DateTimeInputProps>()([
    ...fieldDocs,
    { name: 'value', type: "'AAAA-MM-DDTHH:MM'", default: '—', description: 'Data e hora.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'hourFormat', type: "'12h' | '24h'", default: 'do idioma', description: 'Relógio.' },
    { name: 'timeIncrement', type: '1 | 5 | 10 | 15 | 30', default: '1', description: 'Passo das setas na hora.' },
    { name: 'hasSeconds', type: 'boolean', default: 'false', description: 'Inclui segundos.' },
    { name: 'min', type: 'ISO', default: '—', description: 'Mínimo de data e hora.' },
    { name: 'max', type: 'ISO', default: '—', description: 'Máximo de data e hora.' },
    { name: 'timeLabel', type: 'string', default: "'{label} time'", description: 'Nome da parte da hora; traduza.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão para limpar.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
