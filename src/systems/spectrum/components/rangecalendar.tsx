import { RangeCalendar, type RangeCalendarProps } from '@react-spectrum/s2'
import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
import { flag, jsx, line, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = RangeCalendarProps<ReturnType<typeof today>>

const toProps = (v: Values): Props => ({
  'aria-label': 'Período da viagem',
  visibleMonths: Number(v.visibleMonths),
  minValue: v.minToday ? today(getLocalTimeZone()) : undefined,
  isDateUnavailable: v.noWeekend ? (date) => isWeekend(date, 'pt-BR') : undefined,
  allowsNonContiguousRanges: v.allowsNonContiguousRanges as boolean,
  isDisabled: v.isDisabled as boolean,
  isReadOnly: v.isReadOnly as boolean,
})

const doc: ComponentDoc = {
  controls: [
    choice('visibleMonths', 'Meses à vista', '1', [['1', '1'], ['2', '2'], ['3', '3']]),
    bool('minToday', 'Só a partir de hoje', false, { prop: 'minValue' }),
    bool('noWeekend', 'Sem fim de semana', false, { prop: 'isDateUnavailable' }),
    bool('allowsNonContiguousRanges', 'Período pode pular dias', false, { hint: 'Permite atravessar dias indisponíveis.' }),
    bool('isReadOnly', 'Só leitura'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <RangeCalendar {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          RangeCalendar escolhe <b>começo e fim</b> de um período direto no calendário: hospedagem, férias, relatório.
        </>
      }
      sections={[
        {
          title: 'Um dia ou um período',
          good: { caption: 'Ida e volta pedem um período.', node: <RangeCalendar aria-label="Viagem" /> },
          bad: {
            caption: 'Pedir um período quando a resposta é um dia só, como um nascimento.',
            node: <RangeCalendar aria-label="Nascimento" />,
          },
        },
      ]}
      tips={['Escolher um dia anterior ao primeiro faz dele o começo.', 'Um terceiro clique recomeça o período.', 'Ofereça atalhos (últimos 7 dias, este mês) quando forem frequentes.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['RangeCalendar'],
      extraImports: [
        ...(v.minToday || v.noWeekend
          ? [`import { ${[v.minToday && 'getLocalTimeZone', v.noWeekend && 'isWeekend', v.minToday && 'today'].filter(Boolean).join(', ')} } from '@internationalized/date'`]
          : []),
      ],
      body: jsx('RangeCalendar', [
        line('aria-label="Período da viagem"'),
        raw('visibleMonths', v.visibleMonths !== '1', `visibleMonths={${v.visibleMonths}}`),
        raw('minToday', v.minToday, 'minValue={today(getLocalTimeZone())}'),
        raw('noWeekend', v.noWeekend, "isDateUnavailable={(date) => isWeekend(date, 'pt-BR')}"),
        flag('allowsNonContiguousRanges', v.allowsNonContiguousRanges),
        flag('isReadOnly', v.isReadOnly),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'value', type: '{ start: DateValue; end: DateValue }', default: '—', description: 'Período, quando controlado.' },
    { name: 'defaultValue', type: '{ start: DateValue; end: DateValue }', default: '—', description: 'Período inicial.' },
    { name: 'onChange', type: '(range) => void', default: '—', description: 'Chamado quando o período fecha.' },
    { name: 'visibleMonths', type: 'number', default: '1', description: 'Meses lado a lado.' },
    { name: 'minValue', type: 'DateValue', default: '—', description: 'Primeiro dia permitido.' },
    { name: 'maxValue', type: 'DateValue', default: '—', description: 'Último dia permitido.' },
    { name: 'isDateUnavailable', type: '(date) => boolean', default: '—', description: 'Dias indisponíveis.' },
    { name: 'allowsNonContiguousRanges', type: 'boolean', default: 'false', description: 'Deixa o período atravessar dias indisponíveis.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Mostra sem permitir mudar.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
