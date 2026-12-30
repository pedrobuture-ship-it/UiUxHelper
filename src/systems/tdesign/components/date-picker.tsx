import { DatePicker, DateRangePicker, type DatePickerProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

// Semana e trimestre ficam no formato do pacote: a leitura dele exige o ano primeiro.
const FORMATS: Record<string, string | undefined> = { date: 'DD/MM/YYYY', month: 'MM/YYYY' }
const START: Record<string, string> = { date: '2026-03-12', month: '2026-03', year: '2026', quarter: '2026-Q1', week: '' }
const VALUE_TYPES: Record<string, DatePickerProps['valueType'] | undefined> = { date: 'YYYY-MM-DD', month: 'YYYY-MM' }

const presets = { 'Hoje': '2026-03-12', 'Início do mês': '2026-03-01' }
const rangePresets: Record<string, [string, string]> = { '7 dias': ['2026-03-06', '2026-03-12'], '30 dias': ['2026-02-11', '2026-03-12'] }
const longPresets: Record<string, [string, string]> = { 'Dados dos últimos sete dias corridos': ['2026-03-06', '2026-03-12'] }

function Demo({ values: v }: { values: Values }) {
  const mode = v.mode as NonNullable<DatePickerProps['mode']>
  const shared = {
    mode,
    format: FORMATS[mode],
    valueType: VALUE_TYPES[mode],
    size: v.size as DatePickerProps['size'],
    status: v.status as Status,
    clearable: v.clearable as boolean,
    allowInput: v.allowInput as boolean,
    borderless: v.borderless as boolean,
    disabled: v.disabled as boolean,
  }
  const time = v.time && mode === 'date'
  return (
    <div className="td-field" style={v.range ? { width: 320 } : undefined}>
      {v.range ? (
        <DateRangePicker {...shared} format={time ? 'DD/MM/YYYY HH:mm' : shared.format} valueType={time ? 'YYYY-MM-DD HH:mm' : shared.valueType} enableTimePicker={!!time} presets={v.presets && mode === 'date' ? rangePresets : undefined} />
      ) : (
        <DatePicker {...shared} format={time ? 'DD/MM/YYYY HH:mm' : shared.format} valueType={time ? 'YYYY-MM-DD HH:mm' : shared.valueType} defaultValue={START[mode]} enableTimePicker={!!time} presets={v.presets && mode === 'date' ? presets : undefined} disableDate={v.past ? { after: '2026-03-12' } : undefined} />
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('range', 'Intervalo', false, { hint: 'DateRangePicker: começo e fim.' }),
    choice('mode', 'Precisão', 'date', [['date', 'Dia'], ['week', 'Semana'], ['month', 'Mês'], ['quarter', 'Trimestre'], ['year', 'Ano']], { prop: 'mode' }),
    bool('time', 'Com hora (só dia)', false, { prop: 'enableTimePicker' }),
    bool('presets', 'Atalhos (só dia)', false, { prop: 'presets' }),
    bool('past', 'Bloquear o futuro', false, { prop: 'disableDate', hint: 'Depois de 12/03/2026, a data de exemplo.' }),
    bool('allowInput', 'Permite digitar', false, { prop: 'allowInput' }),
    sizeControl(),
    statusControl(),
    bool('clearable', 'Botão de limpar', true),
    bool('borderless', 'Sem borda'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.range}-${values.mode}-${values.time}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>DatePicker serve para <b>informar uma data ou um período</b>, em formulários e em filtros.</>}
      sections={[
        {
          title: 'Atalhos curtos',
          good: { caption: 'Rótulos diretos e poucos: "7 dias", "30 dias".', node: <div className="td-field"><DateRangePicker format="DD/MM/YYYY" presets={rangePresets} /></div> },
          bad: { caption: 'Frases longas nos atalhos tornam a escolha lenta.', node: <div className="td-field"><DateRangePicker format="DD/MM/YYYY" presets={longPresets} /></div> },
        },
        {
          title: 'Datas conhecidas de cor',
          good: { caption: 'Nascimento se digita mais rápido do que se navega.', node: <div className="td-field"><DatePicker allowInput format="DD/MM/YYYY" valueType="YYYY-MM-DD" placeholder="DD/MM/AAAA" /></div> },
          bad: { caption: 'Só o calendário obriga a voltar décadas, mês a mês.', node: <div className="td-field"><DatePicker format="DD/MM/YYYY" valueType="YYYY-MM-DD" placeholder="Data de nascimento" /></div> },
        },
      ]}
      tips={['A diretriz sugere no máximo 5 atalhos.', 'Ao filtrar dados que já aconteceram, bloqueie as datas futuras.', 'Em páginas de dados, o seletor fica no topo do conteúdo que ele filtra.']}
    />
  ),
  code: (v) => {
    const tag = v.range ? 'DateRangePicker' : 'DatePicker'
    const mode = String(v.mode)
    const time = v.time && mode === 'date'
    const format = time ? 'DD/MM/YYYY HH:mm' : FORMATS[mode]
    const usePresets = v.presets && mode === 'date'
    return example({
      imports: [tag],
      setup: usePresets ? lines([v.range ? "const presets: Record<string, [string, string]> = { '7 dias': ['2026-03-06', '2026-03-12'] }" : "const presets = { 'Início do mês': '2026-03-01' }", 'presets']) : [],
      body: jsx(tag, [
        str('mode', v.mode, 'date'),
        format ? line(`format="${format}"`, time ? 'time' : 'mode') : false,
        format ? line(`valueType="${time ? 'YYYY-MM-DD HH:mm' : VALUE_TYPES[mode]}"`) : false,
        !v.range && !!START[mode] && line(`defaultValue="${START[mode]}"`, 'range'),
        raw('time', time, 'enableTimePicker'),
        raw('presets', usePresets, 'presets={presets}'),
        raw('past', v.past && !v.range, "disableDate={{ after: '2026-03-12' }}"),
        flag('allowInput', v.allowInput),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        flag('clearable', v.clearable),
        flag('borderless', v.borderless),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<DatePickerProps>()([
    { name: 'value', type: 'DateValue', default: "''", description: 'Data (ou defaultValue). No intervalo, um par.' },
    { name: 'mode', type: "'year' | 'quarter' | 'month' | 'week' | 'date'", default: "'date'", description: 'O que se escolhe.' },
    { name: 'format', type: 'string', default: '—', description: 'Como a data aparece; o padrão é AAAA-MM-DD.' },
    { name: 'valueType', type: 'DatePickerValueType', default: "''", description: 'Formato do valor devolvido.' },
    { name: 'enableTimePicker', type: 'boolean', default: 'false', description: 'Escolhe também a hora.' },
    { name: 'presets', type: '{ rótulo: data }', default: '—', description: 'Atalhos.' },
    { name: 'disableDate', type: 'DisableDate', default: '—', description: 'Datas que não podem.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Várias datas soltas.' },
    { name: 'firstDayOfWeek', type: 'number', default: '—', description: 'Primeiro dia da semana.' },
    { name: 'allowInput', type: 'boolean', default: 'false', description: 'Deixa digitar a data.' },
    sizeDoc,
    statusDoc,
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Trocou a data.' },
  ]),
}

export default doc
