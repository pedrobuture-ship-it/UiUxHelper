import { Chart, ChartAxis, ChartGroup, ChartLine, ChartScatter, ChartVoronoiContainer, type ChartLineProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, palette, series } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const list = series(Number(values.count ?? 2))
  return (
    <Box>
      <Chart
        key={JSON.stringify(values)}
        ariaTitle="Implantações por mês"
        containerComponent={<ChartVoronoiContainer labels={({ datum }) => `${datum.name}: ${datum.y}`} constrainToVisibleArea />}
        legendData={list.map((s) => ({ name: s.name }))}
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
          {list.map((s) => (
            <ChartLine key={s.name} data={s.data} interpolation={(values.interpolation ?? 'linear') as 'linear'} />
          ))}
        </ChartGroup>
        {!!values.dots && (
          <ChartGroup>
            {list.map((s) => (
              <ChartScatter key={s.name} data={s.data} />
            ))}
          </ChartGroup>
        )}
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    colorControl,
    range('count', 'Séries', 2, [1, 4, 1]),
    choice('interpolation', 'Traçado', 'linear', [['linear', 'Reto'], ['monotoneX', 'Suave'], ['step', 'Degraus']], { prop: 'interpolation' }),
    bool('dots', 'Pontos', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Compara <b>várias séries ao longo do tempo</b> e revela tendências e relações entre elas.
        </>
      }
      sections={[
        {
          title: 'Pontos',
          good: { caption: 'Com os pontos, fica claro onde há medição.', node: <Demo values={{ count: 2, dots: true }} /> },
          bad: { caption: 'Traçado suave sem pontos sugere valores que ninguém mediu.', node: <Demo values={{ count: 2, interpolation: 'monotoneX' }} /> },
        },
      ]}
      tips={['Não ponha linhas demais no mesmo gráfico.', 'Legenda sempre que houver mais de uma série.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartGroup', 'ChartLine', ...(v.dots ? ['ChartScatter'] : [])],
      lines("const data = [{ x: 'Jan', y: 3 }, { x: 'Fev', y: 5 }, { x: 'Mar', y: 4 }]"),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <Chart', 'themeColor'],
        '    ariaTitle="Implantações por mês"',
        '    height={230}',
        '    width={450}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        '    <ChartAxis dependentAxis showGrid />',
        '    <ChartGroup>',
        ...Array.from({ length: Number(v.count) }, (): [string, string] => [`      <ChartLine data={data} interpolation="${v.interpolation}" />`, v.count !== 1 ? 'count' : 'interpolation']),
        '    </ChartGroup>',
        !!v.dots && ['    <ChartScatter data={data} />', 'dots'],
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartLineProps>()([
    { name: 'data', type: '{ x, y, name? }[]', default: '—', description: 'Pontos.' },
    { name: 'interpolation', type: "'linear' | 'monotoneX' | 'step' …", default: "'linear'", description: 'Forma da linha.' },
    { name: 'style', type: 'object', default: '—', description: 'Espessura, traço e cor.' },
  ]),
}

export default doc
