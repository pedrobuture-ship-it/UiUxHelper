import { DatePicker, type DatePickerProps, type GetProps } from 'antd'
import dayjs from 'dayjs'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const { RangePicker } = DatePicker

const names = { date: 'Data', week: 'Semana', month: 'Mês', quarter: 'Trimestre', year: 'Ano' }
type Picker = keyof typeof names

const doc: ComponentDoc = {
  controls: [
    select('picker', 'O que se escolhe', 'date', Object.entries(names).map(([value, label]) => [value, label])),
    bool('range', 'Intervalo', false, { prop: 'RangePicker', hint: 'Início e fim no mesmo campo.' }),
    bool('showTime', 'Com horário', false, { hint: 'Só quando se escolhe uma data.' }),
    select(
      'format',
      'Formato',
      'DD/MM/YYYY',
      [
        ['', 'O padrão', 'No pt_BR do antd a data aparece como AAAA-MM-DD.'],
        ['DD/MM/YYYY', '31/12/2026'],
        ['D [de] MMMM', '31 de dezembro'],
        ['YYYY-MM-DD', '2026-12-31'],
      ],
      { hint: 'Vale para a escolha de data.' },
    ),
    bool('noPast', 'Bloquear o passado', false, { prop: 'minDate' }),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('allowClear', 'Botão de limpar', true),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const picker = v.picker as Picker
    const time = picker === 'date' && (v.showTime as boolean)
    const common = {
      picker,
      showTime: time ? { format: 'HH:mm' } : undefined,
      format: picker === 'date' && v.format ? `${v.format}${time ? ' HH:mm' : ''}` : undefined,
      minDate: v.noPast ? dayjs() : undefined,
      size: v.size as Size,
      variant: v.variant as FieldVariant,
      status: (v.status || undefined) as DatePickerProps['status'],
      allowClear: v.allowClear as boolean,
      disabled: v.disabled as boolean,
    }
    return v.range ? (
      <RangePicker key={`r-${picker}`} {...common} defaultValue={[dayjs(), dayjs().add(7, 'day')]} className="an-wide" aria-label="Período" />
    ) : (
      <DatePicker key={`s-${picker}`} {...common} defaultValue={dayjs()} className="an-field" aria-label={names[picker]} />
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          Campo que abre um <b>calendário</b>. Escolhe dia, semana, mês, trimestre, ano ou um intervalo. As datas são objetos do
          Day.js.
        </>
      }
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Competência de uma fatura: basta o mês.', node: <DatePicker picker="month" aria-label="Mês" /> },
          bad: { caption: 'Para uma data que se sabe de cor, como nascimento, digitar é mais rápido: aceite o teclado e mostre o formato.', node: <DatePicker aria-label="Nascimento" placeholder="Nascimento" /> },
        },
      ]}
      tips={[
        'O padrão pt_BR mostra AAAA-MM-DD: passe format="DD/MM/YYYY" para o jeito brasileiro.',
        'Traduza com o ConfigProvider e carregue também o idioma do Day.js.',
        'Para datas fora do permitido use disabledDate, minDate e maxDate, e diga o motivo perto do campo.',
      ]}
    />
  ),
  code: (v) => {
    const time = v.picker === 'date' && !!v.showTime
    const tag = v.range ? 'RangePicker' : 'DatePicker'
    return example({
      imports: ['DatePicker'],
      extraImports: [line("import dayjs from 'dayjs'")],
      setup: v.range ? [line('const { RangePicker } = DatePicker', 'range'), line('')] : [],
      body: jsx(tag, [
        line(v.range ? 'aria-label="Período"' : `aria-label="${names[v.picker as Picker]}"`),
        line(v.range ? "defaultValue={[dayjs(), dayjs().add(7, 'day')]}" : 'defaultValue={dayjs()}', 'range'),
        str('picker', v.picker, 'date'),
        time && { key: 'showTime', text: "showTime={{ format: 'HH:mm' }}" },
        v.picker === 'date' && !!v.format && { key: 'format', text: `format="${v.format}${time ? ' HH:mm' : ''}"` },
        flag('noPast', v.noPast, 'minDate={dayjs()}'),
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        !v.allowClear && { key: 'allowClear', text: 'allowClear={false}' },
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<GetProps<typeof DatePicker>>()([
    { name: 'picker', type: "'date' | 'week' | 'month' | 'quarter' | 'year'", default: "'date'", description: 'Unidade escolhida.' },
    { name: 'value', type: 'Dayjs', default: '—', description: 'Data controlada.' },
    { name: 'format', type: 'string | função', default: 'do idioma', description: 'Como a data aparece.' },
    { name: 'showTime', type: 'boolean | objeto', default: '—', description: 'Acrescenta o horário.' },
    { name: 'minDate', type: 'Dayjs', default: '—', description: 'Primeira data possível.' },
    { name: 'maxDate', type: 'Dayjs', default: '—', description: 'Última data possível.' },
    { name: 'disabledDate', type: '(atual, info) => boolean', default: '—', description: 'Bloqueia datas específicas.' },
    { name: 'presets', type: '{ label, value }[]', default: '—', description: 'Atalhos ao lado do calendário.' },
    { name: 'needConfirm', type: 'boolean', default: '—', description: 'Exige confirmar a escolha.' },
    { name: 'allowClear', type: 'boolean', default: 'true', description: 'Botão de limpar.' },
    { name: 'onChange', type: '(data, texto) => void', default: '—', description: 'Escolheu.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
