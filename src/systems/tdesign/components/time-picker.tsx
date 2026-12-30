import { TimePicker, TimeRangePicker, type TimePickerProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

// O campo mostra o valor como veio: ele precisa estar no mesmo formato das colunas.
const START: Record<string, [string, string]> = { 'HH:mm': ['09:30', '18:00'], 'HH:mm:ss': ['09:30:00', '18:00:00'], 'hh:mm a': ['09:30 am', '06:00 pm'] }

const Demo = ({ values: v }: { values: Values }) => {
  const [start, end] = START[String(v.format)]
  const shared = {
    format: String(v.format),
    size: v.size as TimePickerProps['size'],
    status: v.status as Status,
    clearable: v.clearable as boolean,
    allowInput: v.allowInput as boolean,
    borderless: v.borderless as boolean,
    disabled: v.disabled as boolean,
    steps: v.steps ? [1, 15, 15] : undefined,
  }
  return (
    <div className="td-field" style={v.range ? { width: 300 } : undefined}>
      {v.range ? <TimeRangePicker {...shared} defaultValue={[start, end]} placeholder={['Início', 'Fim']} /> : <TimePicker {...shared} defaultValue={start} />}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('range', 'Intervalo', false, { hint: 'TimeRangePicker: começo e fim.' }),
    choice('format', 'Formato', 'HH:mm', [['HH:mm', '24 h'], ['HH:mm:ss', 'Com segundos'], ['hh:mm a', '12 h']], { prop: 'format' }),
    bool('steps', 'Minutos de 15 em 15', false, { prop: 'steps' }),
    bool('allowInput', 'Permite digitar', false, { prop: 'allowInput' }),
    sizeControl(),
    statusControl(),
    bool('clearable', 'Botão de limpar', true),
    bool('borderless', 'Sem borda'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.range}-${values.format}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>TimePicker serve para <b>informar um horário</b> num formulário ou filtrar uma tabela por hora.</>}
      sections={[
        {
          title: 'Precisão na medida',
          good: { caption: 'Reunião se marca em horas e minutos.', node: <div className="td-field"><TimePicker format="HH:mm" steps={[1, 15, 1]} defaultValue="14:00" /></div> },
          bad: { caption: 'Segundos numa agenda só dão mais colunas para rolar.', node: <div className="td-field"><TimePicker format="HH:mm:ss" defaultValue="14:00:00" /></div> },
        },
      ]}
      tips={['Para dia e hora juntos, use o DatePicker com enableTimePicker ou os dois componentes lado a lado.']}
    />
  ),
  code: (v) => {
    const tag = v.range ? 'TimeRangePicker' : 'TimePicker'
    return example({
      imports: [tag],
      body: jsx(tag, [
        str('format', v.format, 'HH:mm:ss'),
        line(v.range ? `defaultValue={['${START[String(v.format)][0]}', '${START[String(v.format)][1]}']}` : `defaultValue="${START[String(v.format)][0]}"`, 'range'),
        raw('steps', v.steps, 'steps={[1, 15, 15]}'),
        flag('allowInput', v.allowInput),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        flag('clearable', v.clearable),
        flag('borderless', v.borderless),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<TimePickerProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Horário (ou defaultValue).' },
    { name: 'format', type: 'string', default: "'HH:mm:ss'", description: 'Colunas e exibição.' },
    { name: 'steps', type: '[hora, minuto, segundo]', default: '[1, 1, 1]', description: 'Passo de cada coluna.' },
    { name: 'disableTime', type: '(h, m, s) => object', default: '—', description: 'Horários que não podem.' },
    { name: 'hideDisabledTime', type: 'boolean', default: 'true', description: 'Esconde os bloqueados.' },
    { name: 'presets', type: '{ rótulo: hora }', default: '—', description: 'Atalhos.' },
    { name: 'allowInput', type: 'boolean', default: 'false', description: 'Deixa digitar.' },
    sizeDoc,
    statusDoc,
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    disabledDoc,
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Confirmou o horário.' },
  ]),
}

export default doc
