import { Chart, ChartArea, ChartAxis, ChartGroup, ChartVoronoiContainer, type ChartAreaProps } from '@patternfly/react-charts/victory'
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
        legendData={values.legend ? list.map((s) => ({ name: s.name })) : undefined}
        legendPosition="bottom"
        height={230}
        width={450}
        maxDomain={{ y: 10 }}
        padding={{ top: 10, bottom: values.legend ? 70 : 40, left: 40, right: 20 }}
        themeColor={palette(values)}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid={values.grid as boolean} />
        <ChartGroup>
          {list.map((s) => (
            <ChartArea key={s.name} data={s.data} interpolation={(values.interpolation ?? 'monotoneX') as 'linear'} />
          ))}
        </ChartGroup>
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    colorControl,
    range('count', 'Séries', 2, [1, 4, 1]),
    choice('interpolation', 'Traçado', 'monotoneX', [['linear', 'Reto'], ['monotoneX', 'Suave'], ['step', 'Degraus']], { prop: 'interpolation' }),
    bool('legend', 'Legenda', true, { prop: 'legendData' }),
    bool('grid', 'Grade', true, { prop: 'showGrid' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra uma <b>tendência no tempo</b>, com o preenchimento dando mais peso visual que a linha.
        </>
      }
      sections={[
        {
          title: 'Sobreposição',
          good: { caption: 'Poucas séries continuam legíveis.', node: <Demo values={{ count: 2, legend: true }} /> },
          bad: { caption: 'Várias áreas se escondem umas atrás das outras.', node: <Demo values={{ count: 4, legend: true }} /> },
        },
      ]}
      tips={['Passe o mouse para ver os valores.', 'Para comparar muitas séries, use linhas.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartArea', 'ChartAxis', 'ChartGroup'],
      lines("const data = [{ x: 'Jan', y: 3 }, { x: 'Fev', y: 5 }, { x: 'Mar', y: 4 }]"),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <Chart', 'themeColor'],
        '    ariaTitle="Implantações por mês"',
        !!v.legend && ["    legendData={[{ name: 'api' }]}", 'legend'],
        !!v.legend && '    legendPosition="bottom"',
        '    height={230}',
        '    width={450}',
        '    padding={{ top: 10, bottom: 70, left: 40, right: 20 }}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        v.grid ? ['    <ChartAxis dependentAxis showGrid />', 'grid'] : ['    <ChartAxis dependentAxis />', 'grid'],
        '    <ChartGroup>',
        ...Array.from({ length: Number(v.count) }, (): [string, string] => [`      <ChartArea data={data} interpolation="${v.interpolation}" />`, v.count !== 1 ? 'count' : 'interpolation']),
        '    </ChartGroup>',
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartAreaProps>()([
    { name: 'data', type: '{ x, y, name? }[]', default: '—', description: 'Pontos.' },
    { name: 'interpolation', type: "'linear' | 'monotoneX' | 'step' …", default: "'linear'", description: 'Forma da linha entre pontos.' },
    { name: 'style', type: 'object', default: '—', description: 'Ajuste fino do desenho.' },
  ]),
}

export default doc
