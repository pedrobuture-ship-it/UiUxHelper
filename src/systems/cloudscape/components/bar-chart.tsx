import { useMemo } from 'react'
import BarChart, { type BarChartProps } from '@cloudscape-design/components/bar-chart'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { chartCode, chartControls, chartDocs, chartProps } from '../cartesian'
import { byDay, days } from '../charts'
import { example, on } from '../kit'

const toSeries = (v: Values): BarChartProps<string>['series'] =>
  v.empty
    ? []
    : [
        { type: 'bar', title: 'Processadas', data: byDay([52, 61, 48, 70, 66]) },
        { type: 'bar', title: 'Com erro', data: byDay([6, 3, 9, 4, 5]) },
        ...(v.threshold ? [{ type: 'threshold' as const, title: 'Meta', y: 60 }] : []),
      ]

function Demo({ values }: { values: Values }) {
  // A mesma lista entre desenhos: o gráfico avisa quando as séries mudam debaixo do filtro.
  const data = useMemo(() => toSeries(values), [values.empty, values.threshold])
  return (
    <div className="cs-wide">
      <BarChart
        {...chartProps(values)}
        series={data}
        xDomain={days}
        stackedBars={values.stackedBars as boolean}
        horizontalBars={values.horizontalBars as boolean}
        xTitle="Dia"
        yTitle="Mensagens"
        ariaLabel="Mensagens por dia"
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('stackedBars', 'Barras empilhadas'), bool('horizontalBars', 'Barras horizontais'), ...chartControls],
  Preview: ({ values }) => <Demo key={`${values.empty}-${values.threshold}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Compara <b>totais por categoria</b>, como dias, regiões ou filas.
        </>
      }
      sections={[
        {
          title: 'Comparação',
          good: { caption: 'Barras lado a lado para comparar valores.', node: <Demo values={{ statusType: 'finished', hideFilter: true }} /> },
          bad: { caption: 'Empilhadas, a série pequena fica difícil de comparar.', node: <Demo values={{ statusType: 'finished', hideFilter: true, stackedBars: true }} /> },
        },
      ]}
      tips={['Use para dados por categoria.', 'Ao detalhar uma métrica, procure ficar em até sete itens.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BarChart'],
      setup: ["const days: string[] = ['seg', 'ter', 'qua']", "const data = [{ x: 'seg', y: 52 }, { x: 'ter', y: 61 }, { x: 'qua', y: 48 }]"],
      body: [
        '<BarChart',
        '  ariaLabel="Mensagens por dia"',
        '  xDomain={days}',
        '  xTitle="Dia"',
        '  yTitle="Mensagens"',
        on('stackedBars', v.stackedBars, '  stackedBars'),
        on('horizontalBars', v.horizontalBars, '  horizontalBars'),
        on('empty', !v.empty, "  series={[{ type: 'bar', title: 'Processadas', data }" + (v.threshold ? ", { type: 'threshold', title: 'Meta', y: 60 }" : '') + ']}'),
        on('empty', v.empty, '  series={[]}'),
        ...chartCode(v),
        '/>',
      ],
    }),
  props: propTable<BarChartProps<string>>()([
    { name: 'stackedBars', type: 'boolean', default: 'false', description: 'Empilha as séries.' },
    { name: 'horizontalBars', type: 'boolean', default: 'false', description: 'Barras deitadas.' },
    ...chartDocs,
  ]),
}

export default doc
