import { Chart, ChartAxis, ChartGroup, ChartLine, ChartThreshold, ChartVoronoiContainer, type ChartThresholdProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControlFrom, months, palette, series } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const [first] = series(1)
  const limit = months.map((x) => ({ name: 'Limite', x, y: Number(values.limit ?? 7) }))
  return (
    <Box>
      <Chart
        key={JSON.stringify(values)}
        ariaTitle="Uso e limite por mês"
        containerComponent={<ChartVoronoiContainer labels={({ datum }) => `${datum.name}: ${datum.y}`} constrainToVisibleArea />}
        legendData={values.legend ? [{ name: 'api' }, { name: 'Limite', symbol: { type: 'threshold' } }] : undefined}
        legendPosition="bottom"
        height={230}
        width={450}
        minDomain={{ y: 0 }}
        maxDomain={{ y: 10 }}
        padding={{ top: 10, bottom: 70, left: 40, right: 20 }}
        themeColor={palette(values)}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid />
        <ChartGroup>
          <ChartLine data={first.data} />
        </ChartGroup>
        <ChartThreshold data={limit} />
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControlFrom('blue'), range('limit', 'Limite', 7, [1, 10, 1], { prop: 'data' }), bool('legend', 'Legenda', true, { prop: 'legendData' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma linha tracejada que marca um <b>limite</b> sobre o gráfico, para ver quando os dados o cruzam.
        </>
      }
      sections={[
        {
          title: 'Identificação',
          good: { caption: 'O limite aparece na legenda.', node: <Demo values={{ themeColor: 'blue', limit: 6, legend: true }} /> },
          bad: { caption: 'Uma linha tracejada sem nome parece outra série ou uma previsão.', node: <Demo values={{ themeColor: 'blue', limit: 6 }} /> },
        },
      ]}
      tips={['Poucos limites por gráfico.', 'Não desenhe limites que ninguém vai usar para decidir.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartLine', 'ChartThreshold'],
      lines("const data = [{ x: 'Jan', y: 3 }, { x: 'Fev', y: 5 }, { x: 'Mar', y: 8 }]", [`const limit = data.map((d) => ({ x: d.x, y: ${v.limit} }))`, 'limit']),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <Chart', 'themeColor'],
        '    ariaTitle="Uso e limite por mês"',
        !!v.legend && ["    legendData={[{ name: 'api' }, { name: 'Limite', symbol: { type: 'threshold' } }]}", 'legend'],
        !!v.legend && '    legendPosition="bottom"',
        '    height={230}',
        '    width={450}',
        '    padding={{ top: 10, bottom: 70, left: 40, right: 20 }}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        '    <ChartAxis dependentAxis showGrid />',
        '    <ChartLine data={data} />',
        '    <ChartThreshold data={limit} />',
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartThresholdProps>()([
    { name: 'data', type: '{ x, y }[]', default: '—', description: 'Pontos da linha de limite.' },
    { name: 'interpolation', type: "'linear' | 'step' …", default: "'linear'", description: 'Forma da linha.' },
    { name: 'style', type: 'object', default: '—', description: 'Cor e traço.' },
  ]),
}

export default doc
