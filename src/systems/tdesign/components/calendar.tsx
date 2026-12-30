import { Calendar, type CalendarProps } from 'tdesign-react'
import { jsx, line, num, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const EVENTS: Record<string, string> = { '2026-03-12': 'Revisão', '2026-03-18': 'Entrega', '2026-03-25': 'Folga' }
// A célula traz a data pronta em formattedDate.
const eventCell = (cell: { formattedDate?: string }) => {
  const event = EVENTS[cell.formattedDate ?? '']
  return event ? <div style={{ fontSize: 12, color: 'var(--td-brand-color)', overflow: 'hidden', whiteSpace: 'nowrap' }}>{event}</div> : null
}

// No cartão as células são estreitas: só um ponto.
const dotCell = (cell: { formattedDate?: string }) => (EVENTS[cell.formattedDate ?? ''] ? <span role="img" aria-label={EVENTS[cell.formattedDate ?? '']} style={{ color: 'var(--td-brand-color)' }}>•</span> : null)

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-full" style={{ maxWidth: v.theme === 'card' ? 320 : undefined, margin: '0 auto', overflowX: 'auto' }}>
    <Calendar
      year={2026}
      month={3}
      value="2026-03-12"
      theme={v.theme as CalendarProps['theme']}
      mode={v.mode as CalendarProps['mode']}
      firstDayOfWeek={Number(v.first)}
      fillWithZero={v.zero as boolean}
      controllerConfig={v.controller ? undefined : false}
      cellAppend={v.events ? (v.theme === 'card' ? dotCell : eventCell) : undefined}
      preventCellContextmenu
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Formato', 'full', [['full', 'Página inteira', 'Calendário de compromissos.'], ['card', 'Cartão', 'Para espaços pequenos.']], { prop: 'theme' }),
    choice('mode', 'Visão', 'month', [['month', 'Mês'], ['year', 'Ano']], { prop: 'mode' }),
    choice('first', 'Semana começa', '1', [['1', 'Segunda'], ['7', 'Domingo']], { prop: 'firstDayOfWeek' }),
    bool('events', 'Compromissos', true, { prop: 'cellAppend' }),
    bool('controller', 'Barra de controle', true, { prop: 'controllerConfig' }),
    bool('zero', 'Dias com zero', true, { prop: 'fillWithZero' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.theme}-${values.mode}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Calendar <b>mostra e opera dados ligados a datas</b>, por mês ou por ano.</>}
      sections={[
        {
          title: 'Para escolher uma data, outro componente',
          good: { caption: 'Compromissos marcados nos dias: o calendário mostra o mês.', node: <div style={{ width: 260 }}><Calendar theme="card" year={2026} month={3} controllerConfig={false} cellAppend={dotCell} /></div> },
          bad: { caption: 'Um calendário inteiro só para preencher um campo: use o DatePicker.', node: <div style={{ width: 260 }}><label>Vencimento</label><Calendar theme="card" year={2026} month={3} controllerConfig={false} /></div> },
        },
      ]}
      tips={['Separe os tipos de compromisso por ícone, cor ou texto, não só por cor.', 'O formato de cartão serve a colunas estreitas; o inteiro, a uma página própria.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Calendar'],
      setup: v.events ? lines("const events: Record<string, string> = { '2026-03-12': 'Revisão', '2026-03-18': 'Entrega' }") : [],
      body: jsx('Calendar', [
        line('year={2026}'),
        line('month={3}'),
        str('theme', v.theme, 'full'),
        str('mode', v.mode, 'month'),
        num('first', v.first, 1, 'firstDayOfWeek'),
        raw('events', v.events, "cellAppend={(cell) => <div>{events[cell.formattedDate ?? '']}</div>}"),
        raw('controller', !v.controller, 'controllerConfig={false}'),
        raw('zero', !v.zero, 'fillWithZero={false}'),
      ]),
    }),
  props: propTable<CalendarProps>()([
    { name: 'year', type: 'string | number', default: '—', description: 'Ano exibido.' },
    { name: 'month', type: 'string | number', default: '—', description: 'Mês exibido.' },
    { name: 'value', type: 'CalendarValue', default: '—', description: 'Dia marcado.' },
    { name: 'theme', type: "'full' | 'card'", default: "'full'", description: 'Página inteira ou cartão.' },
    { name: 'mode', type: "'month' | 'year'", default: "'month'", description: 'Visão.' },
    { name: 'firstDayOfWeek', type: 'number', default: '—', description: 'Primeiro dia da semana, 1 é segunda.' },
    { name: 'cell', type: 'TNode', default: '—', description: 'Célula inteira.' },
    { name: 'cellAppend', type: 'TNode', default: '—', description: 'Conteúdo acrescentado à célula.' },
    { name: 'controllerConfig', type: 'boolean | CalendarController', default: '—', description: 'Barra de controle.' },
    { name: 'fillWithZero', type: 'boolean', default: 'true', description: '"05" em vez de "5".' },
    { name: 'range', type: 'CalendarValue[]', default: '—', description: 'Limita as datas navegáveis.' },
    { name: 'onCellClick', type: '(options) => void', default: '—', description: 'Clicou num dia.' },
  ]),
}

export default doc
