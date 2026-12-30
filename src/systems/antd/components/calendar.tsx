import { Badge, Calendar, type CalendarProps } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useState } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [day, setDay] = useState(dayjs())
  const [mode, setMode] = useState(v.mode as 'month' | 'year')
  const cellRender: CalendarProps<Dayjs>['cellRender'] = (date, info) => {
    if (!v.events || info.type !== 'date' || ![5, 20].includes(date.date())) return info.originNode
    return <Badge status={date.date() === 5 ? 'warning' : 'success'} text={v.fullscreen ? (date.date() === 5 ? 'Folha' : 'Entrega') : undefined} />
  }
  return (
    <div className="an-wide">
      <Calendar
        value={day}
        onChange={setDay}
        mode={mode}
        onPanelChange={(_, next) => setMode(next)}
        fullscreen={v.fullscreen as boolean}
        showWeek={v.showWeek as boolean}
        cellRender={cellRender}
        disabledDate={v.noWeekend ? (d) => d.day() === 0 || d.day() === 6 : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Visão', 'month', [['month', 'Mês'], ['year', 'Ano']]),
    bool('fullscreen', 'Grande', false, { hint: 'Ocupa a página; sem isto vira um calendário compacto.' }),
    bool('showWeek', 'Número da semana'),
    bool('events', 'Eventos nos dias', true, { prop: 'cellRender', hint: 'Dias 5 e 20.' }),
    bool('noWeekend', 'Bloquear fim de semana', false, { prop: 'disabledDate' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.mode)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Mostra dados que <b>são datas</b>: agendas, escalas, preços por dia. Alterna entre mês e ano.</>}
      sections={[
        {
          title: 'Calendar ou DatePicker',
          good: { caption: 'Calendar para ver o que há em cada dia.', node: <p>Agenda da equipe no mês</p> },
          bad: { caption: 'Para preencher uma data num formulário, use DatePicker.', node: <p>Um calendário inteiro só para "data de nascimento"</p> },
        },
      ]}
      tips={['Configure o idioma do Day.js, senão nomes de meses saem em inglês.', 'Nas células, mostre pouco: o detalhe abre ao selecionar.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.events ? ['Badge', 'Calendar'] : ['Calendar'],
      body: jsx('Calendar', [
        str('mode', v.mode, 'month'),
        !v.fullscreen && { key: 'fullscreen', text: 'fullscreen={false}' },
        flag('showWeek', v.showWeek),
        !!v.events && { key: 'events', text: "cellRender={(dia, info) => (info.type === 'date' && dia.date() === 5 ? <Badge status=\"warning\" text=\"Folha\" /> : info.originNode)}" },
        !!v.noWeekend && { key: 'noWeekend', text: 'disabledDate={(dia) => dia.day() === 0 || dia.day() === 6}' },
      ]),
    }),
  props: propTable<CalendarProps<Dayjs>>()([
    { name: 'value', type: 'Dayjs', default: '—', description: 'Dia selecionado.' },
    { name: 'mode', type: "'month' | 'year'", default: "'month'", description: 'Visão; atualize em onPanelChange.' },
    { name: 'fullscreen', type: 'boolean', default: 'true', description: 'Versão grande.' },
    { name: 'showWeek', type: 'boolean', default: 'false', description: 'Número da semana.' },
    { name: 'cellRender', type: '(dia, info) => ReactNode', default: '—', description: 'Conteúdo de cada célula.' },
    { name: 'headerRender', type: 'função', default: '—', description: 'Cabeçalho próprio.' },
    { name: 'disabledDate', type: '(dia) => boolean', default: '—', description: 'Dias que não se escolhem.' },
    { name: 'validRange', type: '[Dayjs, Dayjs]', default: '—', description: 'Faixa navegável.' },
    { name: 'onSelect', type: '(dia, info) => void', default: '—', description: 'Escolheu um dia.' },
    { name: 'onPanelChange', type: '(dia, modo) => void', default: '—', description: 'Mudou de mês ou ano.' },
  ]),
}

export default doc
