import { Calendar, type CalendarProps } from '@react-spectrum/s2'
import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): CalendarProps<ReturnType<typeof today>> => ({
  'aria-label': 'Data da visita',
  visibleMonths: Number(v.visibleMonths),
  firstDayOfWeek: (v.firstDayOfWeek || undefined) as 'mon' | undefined,
  minValue: v.minToday ? today(getLocalTimeZone()) : undefined,
  isDateUnavailable: v.noWeekend ? (date) => isWeekend(date, 'pt-BR') : undefined,
  isDisabled: v.isDisabled as boolean,
  isReadOnly: v.isReadOnly as boolean,
  isInvalid: v.isInvalid as boolean,
  errorMessage: String(v.errorMessage),
})

const doc: ComponentDoc = {
  controls: [
    choice('visibleMonths', 'Meses à vista', '1', [['1', '1'], ['2', '2'], ['3', '3']]),
    choice('firstDayOfWeek', 'A semana começa', '', [['', 'Pelo idioma'], ['mon', 'Segunda']]),
    bool('minToday', 'Só a partir de hoje', false, { prop: 'minValue' }),
    bool('noWeekend', 'Sem fim de semana', false, { prop: 'isDateUnavailable', hint: 'Dias indisponíveis aparecem riscados.' }),
    bool('isReadOnly', 'Só leitura'),
    bool('isDisabled', 'Desativado'),
    bool('isInvalid', 'Com erro'),
    txt('errorMessage', 'Mensagem de erro', 'Escolha um dia com vaga.'),
  ],
  Preview: ({ values }) => <Calendar {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Calendar mostra um mês (ou até três) para <b>escolher um dia à vista</b>. Dentro de um campo, use <b>DatePicker</b>.
        </>
      }
      sections={[
        {
          title: 'Dias que não podem ser escolhidos',
          good: {
            caption: 'Riscados quando estão indisponíveis; diga o motivo por perto.',
            node: (
              <>
                <Calendar aria-label="Vagas" isDateUnavailable={(date) => isWeekend(date, 'pt-BR')} />
                <span>Não atendemos aos sábados e domingos.</span>
              </>
            ),
          },
          bad: { caption: 'Desativar o calendário todo sem explicar.', node: <Calendar aria-label="Vagas" isDisabled /> },
        },
      ]}
      tips={[
        'Indisponível (riscado) e desativado (cinza) são diferentes: um está ocupado, o outro está fora do intervalo.',
        'No máximo três meses à vista.',
        'Não mude o estilo do risco dos dias indisponíveis: ele foi pensado para vários idiomas.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Calendar'],
      extraImports: [
        ...(v.minToday || v.noWeekend
          ? [`import { ${[v.minToday && 'getLocalTimeZone', v.noWeekend && 'isWeekend', v.minToday && 'today'].filter(Boolean).join(', ')} } from '@internationalized/date'`]
          : []),
      ],
      body: jsx('Calendar', [
        line('aria-label="Data da visita"'),
        raw('visibleMonths', v.visibleMonths !== '1', `visibleMonths={${v.visibleMonths}}`),
        str('firstDayOfWeek', v.firstDayOfWeek, ''),
        raw('minToday', v.minToday, 'minValue={today(getLocalTimeZone())}'),
        raw('noWeekend', v.noWeekend, "isDateUnavailable={(date) => isWeekend(date, 'pt-BR')}"),
        flag('isReadOnly', v.isReadOnly),
        flag('isDisabled', v.isDisabled),
        flag('isInvalid', v.isInvalid),
        !!v.isInvalid && str('errorMessage', v.errorMessage),
      ]),
    }),
  props: propTable<CalendarProps<ReturnType<typeof today>>>()([
    { name: 'value', type: 'DateValue', default: '—', description: 'Dia escolhido, quando controlado.' },
    { name: 'defaultValue', type: 'DateValue', default: '—', description: 'Dia escolhido no começo.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'visibleMonths', type: 'number', default: '1', description: 'Meses lado a lado.' },
    { name: 'minValue', type: 'DateValue', default: '—', description: 'Primeiro dia permitido.' },
    { name: 'maxValue', type: 'DateValue', default: '—', description: 'Último dia permitido.' },
    { name: 'isDateUnavailable', type: '(date) => boolean', default: '—', description: 'Dias indisponíveis.' },
    { name: 'firstDayOfWeek', type: "'sun' | 'mon' | …", default: 'pelo idioma', description: 'Dia que abre a semana.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Mostra sem permitir mudar.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Marca a escolha como inválida.' },
    { name: 'errorMessage', type: 'ReactNode', default: '—', description: 'Mensagem do erro.' },
  ]),
}

export default doc
