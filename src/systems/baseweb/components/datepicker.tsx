import ptBR from 'date-fns/locale/pt-BR'
import { useState } from 'react'
import { Datepicker, type DatepickerProps } from 'baseui/datepicker'
import { Input } from 'baseui/input'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, from, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [date, setDate] = useState<Date | Date[] | null>(null)
  return (
    <div style={{ width: 300, minHeight: 360 }}>
      <Datepicker
        aria-label="Data da viagem"
        // o campo com máscara padrão usa findDOMNode, que o React 19 removeu
        overrides={{ Input: { component: Input } }}
        value={date}
        onChange={(e) => setDate(e.date as Date | Date[] | null)}
        range={values.range as boolean}
        monthsShown={Number(values.monthsShown)}
        quickSelect={values.quickSelect as boolean}
        clearable={values.clearable as boolean}
        formatString="dd/MM/yyyy"
        locale={values.ptBR ? ptBR : undefined}
        placeholder={values.range ? 'dd/mm/aaaa – dd/mm/aaaa' : 'dd/mm/aaaa'}
        size={values.size as DatepickerProps['size']}
        disabled={values.disabled as boolean}
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('ptBR', 'Em português', true, { prop: 'locale' }),
    bool('range', 'Período'),
    choice('monthsShown', 'Meses à vista', '1', [['1', '1'], ['2', '2']]),
    fieldSize,
    validation,
    bool('quickSelect', 'Atalhos de período', false, { hint: 'Só com período.' }),
    bool('clearable', 'Botão de limpar'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.range)} values={values} />,
  Usage: () => <Usage intro="Escolhe um dia ou um período num calendário, aceitando também a digitação." tips={['Informe o formato esperado.', 'Limite o calendário com minDate e maxDate quando houver regra.', 'Sem a prop locale, os nomes dos meses saem em inglês.', 'No React 19, troque o campo interno pelo Input comum: o campo com máscara padrão usa uma função que foi removida.']} />,
  code: (v) =>
    example({
      from: 'datepicker',
      imports: ['Datepicker'],
      extraImports: [useStateImport, from('input', 'Input'), !!v.ptBR && { key: 'ptBR', text: "import ptBR from 'date-fns/locale/pt-BR'" }],
      setup: [state('date', 'null', 'Date | Date[] | null')],
      body: jsx('Datepicker', [
        { text: 'value={date}' },
        { text: 'onChange={(e) => setDate(e.date as Date | Date[] | null)}' },
        { text: 'formatString="dd/MM/yyyy"' },
        { text: 'overrides={{ Input: { component: Input } }}' },
        !!v.ptBR && { key: 'ptBR', text: 'locale={ptBR}' },
        flag('range', v.range),
        num('monthsShown', v.monthsShown, 1),
        str('size', v.size, 'default'),
        v.status !== 'none' && { key: 'status', text: String(v.status) },
        flag('quickSelect', v.quickSelect),
        flag('clearable', v.clearable),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<DatepickerProps<Date>>()([
    { name: 'value', type: 'Date | Date[] | null', default: 'null', description: 'Escolha.' },
    { name: 'onChange', type: '({ date }) => void', default: '—', description: 'Mudança.' },
    { name: 'formatString', type: 'string', default: "'yyyy/MM/dd'", description: 'Formato exibido.' },
    { name: 'locale', type: 'locale do date-fns', default: 'inglês', description: 'Idioma dos meses e dias.' },
    { name: 'overrides', type: 'objeto', default: '—', description: 'Troca as peças internas, como o campo (Input).' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Apaga com um clique.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
