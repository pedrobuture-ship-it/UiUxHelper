import { useMemo } from 'react'
import { Timestamp, type TimestampProps } from '@astryxdesign/core/Timestamp'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const formats = ['auto', 'relative', 'relative_short', 'date', 'date_long', 'date_weekday', 'date_time', 'time', 'system_date_time'] as const

function Demo({ values }: { values: Values }) {
  // O instante só muda com a opção: recalcular a cada redesenho faria "há 2 h" virar "há 1 h".
  const value = useMemo(() => new Date(Date.now() - Number(values.ago) * 1000).toISOString(), [values.ago])
  return (
    <Timestamp
      value={value}
      format={values.format as TimestampProps['format']}
      timezoneID={String(values.timezoneID) || undefined}
      isTimezoneShown={values.isTimezoneShown as boolean}
      isLive={values.isLive as boolean}
      hasTooltip={values.hasTooltip as boolean}
      type="large"
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('ago', 'Aconteceu há', '7200', [['40', '40 s'], ['7200', '2 h'], ['2592000', '30 dias']], { prop: 'value' }),
    select('format', 'Formato', 'auto', formats.map((f) => [f, f] as [string, string])),
    choice('timezoneID', 'Fuso', '', [['', 'Do leitor'], ['America/Sao_Paulo', 'São Paulo'], ['UTC', 'UTC']]),
    bool('isTimezoneShown', 'Mostrar o fuso'),
    bool('isLive', 'Atualizar sozinho'),
    bool('hasTooltip', 'Dica com a data completa', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Timestamp escreve um <b>momento de forma legível</b>: relativo quando é recente, completo quando precisa de exatidão.</>}
      sections={[
        {
          title: 'Para gente',
          good: { caption: 'Data por extenso no idioma do app.', node: <Timestamp value="2027-03-15T14:30:00Z" format="date_long" /> },
          bad: { caption: 'Formato de máquina é para logs e ferramentas.', node: <Timestamp value="2027-03-15T14:30:00Z" format="system_date_time" /> },
        },
      ]}
      tips={['Na mesma coluna, um só formato.', 'Público em vários fusos? Mostre o fuso ou use tooltipEntries.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Timestamp'],
      body: jsx('Timestamp', [
        line('value="2027-03-15T14:30:00Z"'),
        str('format', v.format, 'auto'),
        str('timezoneID', v.timezoneID, ''),
        flag('isTimezoneShown', v.isTimezoneShown),
        flag('isLive', v.isLive),
        !v.hasTooltip && line('hasTooltip={false}', 'hasTooltip'),
      ]),
    }),
  props: propTable<TimestampProps>()([
    { name: 'value', type: 'string | number', default: '—', description: 'ISO 8601 ou tempo Unix.' },
    { name: 'format', type: formats.map((f) => `'${f}'`).join(' | '), default: "'auto'", description: 'Como mostrar.' },
    { name: 'timezoneID', type: 'string (IANA)', default: 'do leitor', description: 'Fuso dos formatos absolutos.' },
    { name: 'autoThreshold', type: 'number (s)', default: '604800', description: 'Quando auto deixa de ser relativo.' },
    { name: 'isTimezoneShown', type: 'boolean', default: 'false', description: 'Sigla do fuso.' },
    { name: 'isLive', type: 'boolean', default: 'false', description: 'Atualiza o tempo relativo.' },
    { name: 'hasTooltip', type: 'boolean', default: 'true', description: 'Data completa ao apontar.' },
    { name: 'tooltipEntries', type: 'linhas por fuso', default: '—', description: 'Comparar fusos e copiar.' },
  ]),
}

export default doc
