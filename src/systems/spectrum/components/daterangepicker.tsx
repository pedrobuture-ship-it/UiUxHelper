import { DatePicker, DateRangePicker } from '@react-spectrum/s2'
import { getLocalTimeZone, today } from '@internationalized/date'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = ComponentProps<typeof DateRangePicker>

const toProps = (v: Values) => ({
  ...fieldProps(v),
  granularity: v.granularity as 'day' | 'minute',
  maxVisibleMonths: Number(v.maxVisibleMonths),
  minValue: v.minToday ? today(getLocalTimeZone()) : undefined,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Período da hospedagem'),
    choice('granularity', 'Precisão', 'day', [['day', 'Dia'], ['minute', 'Dia e hora']]),
    choice('maxVisibleMonths', 'Meses no calendário', '1', [['1', '1'], ['2', '2'], ['3', '3']]),
    bool('minToday', 'Só a partir de hoje', false, { prop: 'minValue' }),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <DateRangePicker key={String(values.granularity) + labelKey(values)} {...toProps(values)} UNSAFE_style={{ width: '100%' }} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          DateRangePicker recebe um <b>período</b>: dois campos de data e um calendário que marca o intervalo.
        </>
      }
      sections={[
        {
          title: 'Um campo para o período',
          good: { caption: 'Começo e fim juntos, com o intervalo à vista.', node: <DateRangePicker label="Férias" /> },
          bad: {
            caption: 'Dois campos separados não mostram o intervalo nem impedem fim antes do começo.',
            node: (
              <>
                <DatePicker label="De" />
                <DatePicker label="Até" />
              </>
            ),
          },
        },
      ]}
      tips={['O erro de período deve dizer a regra: mínimo de noites, datas ocupadas.', 'Dois meses lado a lado ajudam quando o período costuma atravessar o mês.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DateRangePicker'],
      extraImports: v.minToday ? ["import { getLocalTimeZone, today } from '@internationalized/date'"] : [],
      body: jsx('DateRangePicker', [
        ...fieldLines(v),
        // Na largura padrão o segundo campo fica cortado.
        line('styles={style({ width: 320 })}'),
        str('granularity', v.granularity, 'day'),
        raw('maxVisibleMonths', v.maxVisibleMonths !== '1', `maxVisibleMonths={${v.maxVisibleMonths}}`),
        raw('minToday', v.minToday, 'minValue={today(getLocalTimeZone())}'),
        line('onChange={(range) => console.log(range?.start, range?.end)}'),
      ]),
    }),
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'value', type: '{ start: DateValue; end: DateValue }', default: '—', description: 'Período, quando controlado.' },
    { name: 'defaultValue', type: '{ start: DateValue; end: DateValue }', default: '—', description: 'Período inicial.' },
    { name: 'onChange', type: '(range) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'granularity', type: "'day' | 'hour' | 'minute' | 'second'", default: "'day'", description: 'Menor parte editável.' },
    { name: 'maxVisibleMonths', type: 'number', default: '1', description: 'Máximo de meses no calendário.' },
    { name: 'minValue', type: 'DateValue', default: '—', description: 'Primeira data permitida.' },
    { name: 'maxValue', type: 'DateValue', default: '—', description: 'Última data permitida.' },
    { name: 'startName', type: 'string', default: '—', description: 'Nome do começo no formulário.' },
    { name: 'endName', type: 'string', default: '—', description: 'Nome do fim no formulário.' },
  ]),
}

export default doc
