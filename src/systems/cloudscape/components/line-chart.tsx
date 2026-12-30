import { useMemo } from 'react'
import LineChart, { type LineChartProps } from '@cloudscape-design/components/line-chart'
import { propTable } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { chartCode, chartControls, chartDocs, chartProps } from '../cartesian'
import { hourLabel, incoming, outgoing, series } from '../charts'
import { example, on } from '../kit'

const toSeries = (v: Values): LineChartProps<Date>['series'] =>
  v.empty
    ? []
    : [
        { type: 'line', title: 'Entrada', data: series(incoming) },
        { type: 'line', title: 'Saída', data: series(outgoing) },
        ...(v.threshold ? [{ type: 'threshold' as const, title: 'Limite', y: 70 }] : []),
      ]

function Demo({ values }: { values: Values }) {
  // A mesma lista entre desenhos: o gráfico avisa quando as séries mudam debaixo do filtro.
  const data = useMemo(() => toSeries(values), [values.empty, values.threshold])
  return (
    <div className="cs-wide">
      <LineChart
        {...chartProps(values)}
        series={data}
        xScaleType="time"
        xTitle="Hora"
        yTitle="Mensagens"
        ariaLabel="Mensagens por hora"
        xTickFormatter={hourLabel}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: chartControls,
  Preview: ({ values }) => <Demo key={`${values.empty}-${values.threshold}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra como uma ou mais séries <b>mudam ao longo do tempo</b>.
        </>
      }
      sections={[
        {
          title: 'Eixos',
          good: { caption: 'Eixo X com a unidade de tempo e rótulos espaçados.', node: <Demo values={{ statusType: 'finished', hideFilter: true }} /> },
          bad: { caption: 'Sem legenda, não se sabe qual linha é qual.', node: <Demo values={{ statusType: 'finished', hideFilter: true, hideLegend: true }} /> },
        },
      ]}
      tips={['Ao detalhar uma métrica, procure ficar em até sete itens.', 'Dê um nome ao gráfico com `ariaLabel`.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['LineChart'],
      setup: ['const data = [8, 9, 10].map((h, i) => ({ x: new Date(2026, 0, 1, h), y: [32, 48, 61][i] }))'],
      body: [
        '<LineChart',
        '  ariaLabel="Mensagens por hora"',
        '  xScaleType="time"',
        '  xTitle="Hora"',
        '  yTitle="Mensagens"',
        on('empty', !v.empty, "  series={[{ type: 'line', title: 'Entrada', data }" + (v.threshold ? ", { type: 'threshold', title: 'Limite', y: 70 }" : '') + ']}'),
        on('empty', v.empty, '  series={[]}'),
        ...chartCode(v),
        '/>',
      ],
    }),
  props: propTable<LineChartProps<Date>>()([...chartDocs]),
}

export default doc
