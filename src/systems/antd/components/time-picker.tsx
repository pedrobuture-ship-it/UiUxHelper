import { TimePicker, type GetProps, type TimePickerProps } from 'antd'
import dayjs from 'dayjs'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const at = (hour: number, minute: number) => dayjs().hour(hour).minute(minute).second(0)

const doc: ComponentDoc = {
  controls: [
    bool('range', 'Intervalo', false, { prop: 'RangePicker' }),
    choice('format', 'Formato', 'HH:mm', [['HH:mm', 'Hora e minuto'], ['HH:mm:ss', 'Com segundos']]),
    range('minuteStep', 'Passo dos minutos', 1, [1, 30, 1]),
    bool('use12Hours', 'Relógio de 12 horas', false),
    bool('needConfirm', 'Exigir confirmação', true),
    bool('changeOnScroll', 'Escolher ao rolar'),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const common = {
      format: v.use12Hours ? String(v.format).replace('HH', 'h') + ' A' : String(v.format),
      minuteStep: Number(v.minuteStep) as 1,
      use12Hours: v.use12Hours as boolean,
      needConfirm: v.needConfirm as boolean,
      changeOnScroll: v.changeOnScroll as boolean,
      size: v.size as Size,
      variant: v.variant as FieldVariant,
      status: (v.status || undefined) as TimePickerProps['status'],
      disabled: v.disabled as boolean,
    }
    return v.range ? (
      <TimePicker.RangePicker {...common} defaultValue={[at(9, 0), at(18, 0)]} className="an-wide" aria-label="Horário de atendimento" />
    ) : (
      <TimePicker {...common} defaultValue={at(14, 30)} className="an-field" aria-label="Horário" />
    )
  },
  Usage: () => (
    <Usage
      intro={<>Campo para escolher <b>horário</b> em colunas roláveis, ou digitar.</>}
      sections={[
        {
          title: 'Passo',
          good: { caption: 'Agenda de meia em meia hora mostra só :00 e :30.', node: <TimePicker aria-label="Horário" format="HH:mm" minuteStep={30} /> },
          bad: { caption: 'Sessenta minutos para marcar consulta de hora cheia.', node: <TimePicker aria-label="Horário" format="HH:mm:ss" /> },
        },
      ]}
      tips={['No Brasil o comum é o relógio de 24 horas.', 'Bloqueie horários indisponíveis com disabledTime.']}
    />
  ),
  code: (v) => {
    const format = v.use12Hours ? String(v.format).replace('HH', 'h') + ' A' : String(v.format)
    return example({
      imports: ['TimePicker'],
      extraImports: [line("import dayjs from 'dayjs'")],
      body: jsx(v.range ? 'TimePicker.RangePicker' : 'TimePicker', [
        line(v.range ? 'aria-label="Horário de atendimento"' : 'aria-label="Horário"'),
        line(v.range ? "defaultValue={[dayjs().hour(9).minute(0), dayjs().hour(18).minute(0)]}" : 'defaultValue={dayjs().hour(14).minute(30)}', 'range'),
        line(`format="${format}"`, v.use12Hours ? 'use12Hours' : 'format'),
        num('minuteStep', v.minuteStep, 1),
        flag('use12Hours', v.use12Hours),
        !v.needConfirm && { key: 'needConfirm', text: 'needConfirm={false}' },
        flag('changeOnScroll', v.changeOnScroll),
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<GetProps<typeof TimePicker>>()([
    { name: 'value', type: 'Dayjs', default: '—', description: 'Horário controlado.' },
    { name: 'format', type: 'string', default: "'HH:mm:ss'", description: 'Colunas e texto exibidos.' },
    { name: 'hourStep', type: 'number', default: '1', description: 'Passo das horas.' },
    { name: 'minuteStep', type: 'number', default: '1', description: 'Passo dos minutos.' },
    { name: 'use12Hours', type: 'boolean', default: 'false', description: 'Relógio de 12 horas.' },
    { name: 'needConfirm', type: 'boolean', default: '—', description: 'Exige o botão de OK.' },
    { name: 'changeOnScroll', type: 'boolean', default: 'false', description: 'Rolar já seleciona.' },
    { name: 'disabledTime', type: 'função', default: '—', description: 'Horários indisponíveis.' },
    { name: 'renderExtraFooter', type: '() => ReactNode', default: '—', description: 'Conteúdo no pé do painel.' },
    { name: 'onChange', type: '(hora, texto) => void', default: '—', description: 'Escolheu.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
