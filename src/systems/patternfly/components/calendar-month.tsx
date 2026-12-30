import { useState } from 'react'
import { CalendarMonth, type CalendarProps, type Weekday } from '@patternfly/react-core'
import { jsx, line, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [date, setDate] = useState(() => new Date(2030, 0, 15))
  const weekdays = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6
  return (
    <CalendarMonth
      date={date}
      locale={String(values.locale)}
      weekStart={Number(values.weekStart) as Weekday}
      validators={values.weekdays ? [weekdays] : undefined}
      prevMonthAriaLabel="Mês anterior"
      nextMonthAriaLabel="Próximo mês"
      yearInputAriaLabel="Ano"
      inlineProps={values.inline ? { component: 'article', title: 'Data da entrega', ariaLabelledby: 'pf-cal-title' } : undefined}
      onChange={(_, d) => setDate(d)}
      onMonthChange={(_, d) => d && setDate(d)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('locale', 'Idioma', 'pt-BR', [['pt-BR', 'Português'], ['en-US', 'Inglês'], ['es-ES', 'Espanhol']]),
    choice('weekStart', 'Semana começa', '0', [['0', 'Domingo'], ['1', 'Segunda'], ['6', 'Sábado']]),
    bool('weekdays', 'Só dias úteis', false, { prop: 'validators' }),
    bool('inline', 'Fixo na página', false, { prop: 'inlineProps', hint: 'Com título, fora de um seletor de data.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Calendar month mostra <b>um mês</b> para escolher um dia. É o calendário que o Date picker abre.
        </>
      }
      sections={[
        {
          title: 'Onde usar',
          good: { caption: 'Fixo quando a data é o centro da tarefa.', node: <Demo values={{ locale: 'pt-BR', weekStart: '0' }} /> },
          bad: { caption: 'Datas distantes (nascimento) são mais rápidas digitadas.', node: <input aria-label="Data de nascimento" placeholder="DD/MM/AAAA" /> },
        },
      ]}
      tips={['Dias que não podem ser escolhidos aparecem desativados (validators).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CalendarMonth'],
      extraImports: [useStateImport],
      setup: [line('const [date, setDate] = useState(new Date(2030, 0, 15))'), line('')],
      body: jsx('CalendarMonth', [
        { text: 'date={date}' },
        { key: 'locale', text: `locale="${v.locale}"` },
        raw('weekStart', v.weekStart !== '0', `weekStart={${v.weekStart}}`),
        raw('weekdays', v.weekdays, 'validators={[(d) => d.getDay() !== 0 && d.getDay() !== 6]}'),
        raw('inline', v.inline, "inlineProps={{ component: 'article', title: 'Data da entrega' }}"),
        { text: 'onChange={(_, d) => setDate(d)}' },
      ]),
    }),
  props: propTable<CalendarProps>()([
    { name: 'date', type: 'Date', default: 'hoje', description: 'Data escolhida.' },
    { name: 'onChange', type: '(event, date) => void', default: '—', description: 'Dia clicado.' },
    { name: 'onMonthChange', type: '(event, date) => void', default: '—', description: 'Mês trocado.' },
    { name: 'locale', type: 'string', default: 'do navegador', description: 'Idioma.' },
    { name: 'weekStart', type: '0 … 6', default: '0', description: 'Primeiro dia da semana.' },
    { name: 'rangeStart', type: 'Date', default: '—', description: 'Início de um período, para destacar o intervalo.' },
    { name: 'validators', type: '((date) => boolean)[]', default: '—', description: 'Dias permitidos.' },
    { name: 'inlineProps', type: '{ component, title, ariaLabelledby }', default: '—', description: 'Uso fixo na página.' },
  ]),
}

export default doc
