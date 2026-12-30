import { useMemo } from 'react'
import AreaChart, { type AreaChartProps } from '@cloudscape-design/components/area-chart'
import { propTable } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { chartCode, chartControls, chartDocs, chartProps } from '../cartesian'
import { hourLabel, series } from '../charts'
import { example, on } from '../kit'

const toSeries = (v: Values): AreaChartProps<Date>['series'] =>
  v.empty
    ? []
    : [
        { type: 'area', title: 'Pedidos', data: series([18, 26, 34, 30, 40, 36]) },
        { type: 'area', title: 'Pagamentos', data: series([10, 14, 18, 16, 22, 20]) },
        ...(v.threshold ? [{ type: 'threshold' as const, title: 'Limite', y: 60 }] : []),
      ]

function Demo({ values }: { values: Values }) {
  // A mesma lista entre desenhos: o gráfico avisa quando as séries mudam debaixo do filtro.
  const data = useMemo(() => toSeries(values), [values.empty, values.threshold])
  return (
    <div className="cs-wide">
      <AreaChart {...chartProps(values)} series={data} xScaleType="time" xTitle="Hora" yTitle="Mensagens" ariaLabel="Mensagens por fila" xTickFormatter={hourLabel} />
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
          Séries <b>empilhadas</b> ao longo do tempo, para ver o total e a parte de cada uma.
        </>
      }
      sections={[
        {
          title: 'Quantas séries',
          good: { caption: 'Duas ou mais partes de um mesmo total.', node: <Demo values={{ statusType: 'finished', hideFilter: true }} /> },
          bad: {
            caption: 'Com uma série só, use o Line chart.',
            node: (
              <div className="cs-wide">
                <AreaChart ariaLabel="Uma série" height={220} hideFilter xScaleType="time" series={[{ type: 'area', title: 'Pedidos', data: series([18, 26, 34, 30, 40, 36]) }]} xTickFormatter={hourLabel} />
              </div>
            ),
          },
        },
      ]}
      tips={['Mostre a unidade de tempo no eixo X.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AreaChart'],
      setup: ['const data = [8, 9, 10].map((h, i) => ({ x: new Date(2026, 0, 1, h), y: [18, 26, 34][i] }))'],
      body: [
        '<AreaChart',
        '  ariaLabel="Mensagens por fila"',
        '  xScaleType="time"',
        '  xTitle="Hora"',
        '  yTitle="Mensagens"',
        on('empty', !v.empty, "  series={[{ type: 'area', title: 'Pedidos', data }, { type: 'area', title: 'Pagamentos', data }" + (v.threshold ? ", { type: 'threshold', title: 'Limite', y: 60 }" : '') + ']}'),
        on('empty', v.empty, '  series={[]}'),
        ...chartCode(v),
        '/>',
      ],
    }),
  props: propTable<AreaChartProps<Date>>()([...chartDocs]),
}

export default doc
