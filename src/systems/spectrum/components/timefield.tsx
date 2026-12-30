import { TimeField } from '@react-spectrum/s2'
import { Time } from '@internationalized/date'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = ComponentProps<typeof TimeField>

const toProps = (v: Values) => ({
  ...fieldProps(v),
  granularity: v.granularity as 'hour' | 'minute' | 'second',
  hourCycle: (v.hourCycle ? Number(v.hourCycle) : undefined) as 12 | 24 | undefined,
  defaultValue: v.filled ? new Time(14, 30) : undefined,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Horário da reunião'),
    choice('granularity', 'Precisão', 'minute', [['hour', 'Hora'], ['minute', 'Minuto'], ['second', 'Segundo']]),
    choice('hourCycle', 'Relógio', '', [['', 'Pelo idioma'], ['12', '12 h'], ['24', '24 h']]),
    bool('filled', 'Com valor inicial', false, { prop: 'defaultValue' }),
  ],
  Preview: ({ values }) => <TimeField key={String(values.filled) + labelKey(values)} {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          TimeField recebe um <b>horário</b>, em trechos de hora e minuto, no relógio de 12 ou 24 horas conforme o idioma.
        </>
      }
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Só o que interessa: hora e minuto.', node: <TimeField label="Entrada" defaultValue={new Time(9, 0)} /> },
          bad: { caption: 'Segundos para marcar uma reunião só atrapalham.', node: <TimeField label="Entrada" granularity="second" defaultValue={new Time(9, 0, 0)} /> },
        },
      ]}
      tips={['Se só há alguns horários possíveis, um Picker é mais claro.', 'Diga o fuso quando as pessoas estiverem em lugares diferentes.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TimeField'],
      extraImports: v.filled ? ["import { Time } from '@internationalized/date'"] : [],
      body: jsx('TimeField', [
        ...fieldLines(v),
        str('granularity', v.granularity, 'minute'),
        raw('hourCycle', v.hourCycle, `hourCycle={${v.hourCycle}}`),
        !!v.filled && line('defaultValue={new Time(14, 30)}', 'filled'),
      ]),
    }),
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'value', type: 'TimeValue', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'TimeValue', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'granularity', type: "'hour' | 'minute' | 'second'", default: "'minute'", description: 'Menor parte editável.' },
    { name: 'hourCycle', type: '12 | 24', default: 'pelo idioma', description: 'Formato do relógio.' },
    { name: 'minValue', type: 'TimeValue', default: '—', description: 'Primeiro horário permitido.' },
    { name: 'maxValue', type: 'TimeValue', default: '—', description: 'Último horário permitido.' },
  ]),
}

export default doc
