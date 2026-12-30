import { Chart, ChartAxis, ChartBoxPlot, ChartVoronoiContainer, type ChartBoxPlotProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, months, palette } from '../charts'
import { lines } from '../kit'

const samples = [
  [120, 135, 150, 160, 190, 260],
  [110, 125, 140, 155, 170, 200],
  [140, 160, 180, 210, 240, 330],
  [100, 115, 130, 140, 150, 175],
  [130, 145, 165, 180, 205, 240],
  [105, 118, 128, 139, 155, 180],
]

function Demo({ values }: { values: Values }) {
  const data = samples.slice(0, Number(values.count ?? 4)).map((y, i) => ({ name: months[i], x: months[i], y }))
  return (
    <Box>
      <Chart
        key={JSON.stringify(values)}
        ariaTitle="Tempo de resposta por mês, em milissegundos"
        containerComponent={<ChartVoronoiContainer labels={({ datum }) => (datum._median ? `mínimo ${datum._min} · mediana ${datum._median} · máximo ${datum._max} ms` : '')} constrainToVisibleArea />}
        height={230}
        width={450}
        domain={{ y: [0, 350] }}
        domainPadding={{ x: 35 }}
        padding={{ top: 10, bottom: 40, left: 45, right: 10 }}
        themeColor={palette(values)}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid={values.grid as boolean} />
        <ChartBoxPlot data={data} />
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControl, range('count', 'Grupos', 4, [2, 6, 1]), bool('grid', 'Grade', true, { prop: 'showGrid' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Resume a <b>distribuição</b> de cada grupo: mínimo, quartis, mediana e máximo.
        </>
      }
      sections={[
        {
          title: 'Público',
          good: { caption: 'Para quem lê estatística: compara dispersão, não só a média.', node: <Demo values={{ count: 4, grid: true }} /> },
          bad: { caption: 'Sem explicação, a caixa é um enigma: para totais simples, use barras.', node: <Demo values={{ count: 2 }} /> },
        },
      ]}
      tips={['Passe o mouse para ler os valores.', 'Diga a unidade no título.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartBoxPlot'],
      lines("const data = [{ x: 'Jan', y: [120, 135, 150, 160, 190, 260] }, { x: 'Fev', y: [110, 125, 140, 155, 170, 200] }]"),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <Chart', 'themeColor'],
        '    ariaTitle="Tempo de resposta por mês"',
        '    domainPadding={{ x: 35 }}',
        '    height={230}',
        '    width={450}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        v.grid ? ['    <ChartAxis dependentAxis showGrid />', 'grid'] : ['    <ChartAxis dependentAxis />', 'grid'],
        ['    <ChartBoxPlot data={data} />', 'count'],
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartBoxPlotProps>()([
    { name: 'data', type: '{ x, y: number[] }[]', default: '—', description: 'Amostras de cada grupo.' },
    { name: 'boxWidth', type: 'number', default: '20', description: 'Largura da caixa.' },
    { name: 'whiskerWidth', type: 'number', default: '—', description: 'Largura das hastes.' },
  ]),
}

export default doc
