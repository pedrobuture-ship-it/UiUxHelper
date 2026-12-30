import { useMemo } from 'react'
import MixedLineBarChart, { type MixedLineBarChartProps } from '@cloudscape-design/components/mixed-line-bar-chart'
import { propTable } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { chartCode, chartControls, chartDocs, chartProps } from '../cartesian'
import { byDay, days } from '../charts'
import { example, on } from '../kit'

const toSeries = (v: Values): MixedLineBarChartProps<string>['series'] =>
  v.empty
    ? []
    : [
        { type: 'bar', title: 'Recebidas', data: byDay([52, 61, 48, 70, 66]) },
        { type: 'line', title: 'Média da semana', data: byDay([59, 59, 59, 59, 59]) },
        ...(v.threshold ? [{ type: 'threshold' as const, title: 'Capacidade', y: 75 }] : []),
      ]

function Demo({ values }: { values: Values }) {
  // A mesma lista entre desenhos: o gráfico avisa quando as séries mudam debaixo do filtro.
  const data = useMemo(() => toSeries(values), [values.empty, values.threshold])
  return (
    <div className="cs-wide">
      <MixedLineBarChart {...chartProps(values)} series={data} xDomain={days} xScaleType="categorical" xTitle="Dia" yTitle="Mensagens" ariaLabel="Recebidas e média" />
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
          Barras e linhas no <b>mesmo gráfico</b>, para séries diferentes mas relacionadas, como um total e sua média.
        </>
      }
      sections={[
        {
          title: 'Séries relacionadas',
          good: { caption: 'A linha dá contexto às barras, na mesma unidade.', node: <Demo values={{ statusType: 'finished', hideFilter: true }} /> },
          bad: { caption: 'Sem legenda, barra e linha ficam sem nome.', node: <Demo values={{ statusType: 'finished', hideFilter: true, hideLegend: true, threshold: true }} /> },
        },
      ]}
      tips={['Use categorias no eixo X.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['MixedLineBarChart'],
      setup: ["const days: string[] = ['seg', 'ter', 'qua']", "const data = [{ x: 'seg', y: 52 }, { x: 'ter', y: 61 }, { x: 'qua', y: 48 }]", "const average = data.map((d) => ({ x: d.x, y: 54 }))"],
      body: [
        '<MixedLineBarChart',
        '  ariaLabel="Recebidas e média"',
        '  xScaleType="categorical"',
        '  xDomain={days}',
        on('empty', !v.empty, "  series={[{ type: 'bar', title: 'Recebidas', data }, { type: 'line', title: 'Média', data: average }" + (v.threshold ? ", { type: 'threshold', title: 'Capacidade', y: 75 }" : '') + ']}'),
        on('empty', v.empty, '  series={[]}'),
        ...chartCode(v),
        '/>',
      ],
    }),
  props: propTable<MixedLineBarChartProps<string>>()([...chartDocs]),
}

export default doc
