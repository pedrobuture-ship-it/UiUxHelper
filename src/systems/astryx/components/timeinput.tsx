import { useState } from 'react'
import { TimeInput, type ISOTimeString, type TimeInputProps } from '@astryxdesign/core/TimeInput'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<TimeInputProps['value']>('09:30' as ISOTimeString)
  return (
    <div className="ax-narrow">
      <TimeInput
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        hourFormat={values.hourFormat as '24h'}
        increment={Number(values.increment)}
        hasSeconds={values.hasSeconds as boolean}
        hasClear={values.hasClear as boolean}
        placeholder="Escolha a hora"
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Horário de entrega'),
    choice('hourFormat', 'Relógio', '24h', [['24h', '24 horas'], ['12h', '12 horas']]),
    choice('increment', 'Passo dos minutos', '1', [['1', '1'], ['5', '5'], ['15', '15'], ['30', '30']]),
    sizes(),
    bool('hasSeconds', 'Segundos'),
    bool('hasClear', 'Botão de limpar'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>TimeInput recebe <b>uma hora do dia</b>: digitada no computador, no seletor do aparelho no toque.</>}
      sections={[
        {
          title: 'Faixa permitida',
          good: { caption: 'A legenda diz o horário de funcionamento.', node: <TimeInput label="Retirada" description="Das 9h às 18h." value={'10:00' as ISOTimeString} min={'09:00' as ISOTimeString} max={'18:00' as ISOTimeString} hourFormat="24h" onChange={() => {}} /> },
          bad: { caption: 'Duração ("2h30") não é hora do dia.', node: <TimeInput label="Duração do curso" value={'02:30' as ISOTimeString} hourFormat="24h" onChange={() => {}} /> },
        },
      ]}
      tips={['Setas para cima e para baixo somam o passo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TimeInput'],
      extraImports: [useStateImport, "import type { ISOTimeString } from '@astryxdesign/core/TimeInput'"],
      setup: ["const [value, setValue] = useState<ISOTimeString | undefined>('09:30' as ISOTimeString)", ''],
      body: jsx('TimeInput', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        str('hourFormat', v.hourFormat),
        num('increment', v.increment, 1),
        str('size', v.size, 'md'),
        flag('hasSeconds', v.hasSeconds),
        flag('hasClear', v.hasClear),
      ]),
    }),
  props: propTable<TimeInputProps>()([
    ...fieldDocs,
    { name: 'value', type: "'HH:MM'", default: '—', description: 'Hora escolhida.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'hourFormat', type: "'12h' | '24h'", default: 'do idioma', description: 'Relógio.' },
    { name: 'increment', type: 'number', default: '1', description: 'Minutos por seta.' },
    { name: 'min', type: "'HH:MM'", default: '—', description: 'Mais cedo.' },
    { name: 'max', type: "'HH:MM'", default: '—', description: 'Mais tarde.' },
    { name: 'hasSeconds', type: 'boolean', default: 'false', description: 'Inclui segundos.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão para limpar.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
