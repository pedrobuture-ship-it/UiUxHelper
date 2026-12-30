import { DatePicker } from '@react-spectrum/s2'
import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
import type { ComponentProps } from 'react'
import { jsx, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = ComponentProps<typeof DatePicker>

const toProps = (v: Values) => ({
  ...fieldProps(v),
  granularity: v.granularity as 'day' | 'minute',
  maxVisibleMonths: Number(v.maxVisibleMonths),
  minValue: v.minToday ? today(getLocalTimeZone()) : undefined,
  isDateUnavailable: v.noWeekend ? (date: Parameters<typeof isWeekend>[0]) => isWeekend(date, 'pt-BR') : undefined,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Data da entrega'),
    choice('granularity', 'Precisão', 'day', [['day', 'Dia'], ['minute', 'Dia e hora']]),
    choice('maxVisibleMonths', 'Meses no calendário', '1', [['1', '1'], ['2', '2'], ['3', '3']]),
    bool('minToday', 'Só a partir de hoje', false, { prop: 'minValue' }),
    bool('noWeekend', 'Sem fim de semana', false, { prop: 'isDateUnavailable' }),
  ],
  Preview: ({ values }) => <DatePicker key={String(values.granularity) + labelKey(values)} {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          DatePicker junta o <b>campo de data</b> e um botão que abre o calendário: dá para digitar ou escolher.
        </>
      }
      sections={[
        {
          title: 'Explicar os limites',
          good: {
            caption: 'O texto de ajuda diz o que dá para escolher.',
            node: <DatePicker label="Entrega" description="De segunda a sexta." isDateUnavailable={(date) => isWeekend(date, 'pt-BR')} />,
          },
          bad: { caption: 'Os dias riscados ficam sem explicação.', node: <DatePicker label="Entrega" isDateUnavailable={(date) => isWeekend(date, 'pt-BR')} /> },
        },
      ]}
      tips={[
        'Se o valor não pode ser mudado, use isReadOnly: o botão do calendário deixa de funcionar.',
        'Desativado é para algo que depende de outro passo; diga qual.',
        'O erro deve ajudar a corrigir, não só apontar.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['DatePicker'],
      extraImports: [
        ...(v.minToday || v.noWeekend
          ? [`import { ${[v.minToday && 'getLocalTimeZone', v.noWeekend && 'isWeekend', v.minToday && 'today'].filter(Boolean).join(', ')} } from '@internationalized/date'`]
          : []),
      ],
      body: jsx('DatePicker', [
        ...fieldLines(v),
        str('granularity', v.granularity, 'day'),
        raw('maxVisibleMonths', v.maxVisibleMonths !== '1', `maxVisibleMonths={${v.maxVisibleMonths}}`),
        raw('minToday', v.minToday, 'minValue={today(getLocalTimeZone())}'),
        raw('noWeekend', v.noWeekend, "isDateUnavailable={(date) => isWeekend(date, 'pt-BR')}"),
      ]),
    }),
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'value', type: 'DateValue', default: '—', description: 'Data, quando controlado.' },
    { name: 'defaultValue', type: 'DateValue', default: '—', description: 'Data inicial.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'granularity', type: "'day' | 'hour' | 'minute' | 'second'", default: "'day'", description: 'Menor parte editável.' },
    { name: 'maxVisibleMonths', type: 'number', default: '1', description: 'Máximo de meses no calendário.' },
    { name: 'minValue', type: 'DateValue', default: '—', description: 'Primeira data permitida.' },
    { name: 'maxValue', type: 'DateValue', default: '—', description: 'Última data permitida.' },
    { name: 'isDateUnavailable', type: '(date) => boolean', default: '—', description: 'Datas indisponíveis.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Mostra sem permitir mudar.' },
  ]),
}

export default doc
