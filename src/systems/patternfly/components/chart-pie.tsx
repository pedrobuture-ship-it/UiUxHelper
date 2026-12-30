import { ChartPie, type ChartPieProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, palette, shares } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const data = values.equal
    ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((x, i) => ({ x, y: 12 + (i % 2) }))
    : shares.slice(0, Number(values.count ?? 4))
  return (
    <Box width={380} height={values.legend ? 220 : 200}>
      <ChartPie
        key={JSON.stringify(values)}
        ariaTitle="Uso por serviço"
        data={data}
        labels={({ datum }) => `${datum.x}: ${datum.y}`}
        legendData={values.legend ? data.map((d) => ({ name: `${d.x}: ${d.y}` })) : undefined}
        legendOrientation="vertical"
        legendPosition="right"
        constrainToVisibleArea
        height={200}
        width={380}
        padding={{ top: 10, bottom: 10, left: 10, right: values.legend ? 150 : 10 }}
        themeColor={palette(values)}
      />
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControl, range('count', 'Fatias', 4, [2, 4, 1]), bool('legend', 'Legenda', true, { prop: 'legendData' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Compara <b>partes de um todo</b>.
        </>
      }
      sections={[
        {
          title: 'Quando serve',
          good: { caption: 'Poucas fatias com tamanhos bem diferentes.', node: <Demo values={{ count: 3, legend: true }} /> },
          bad: { caption: 'Fatias parecidas não se comparam: use barras.', node: <Demo values={{ equal: true }} /> },
        },
      ]}
      tips={['A legenda informa o valor atual de cada fatia.', 'Para destacar o total no centro, use o anel (donut).']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartPie'],
      lines(`const data = [{ x: 'api', y: 45 }, { x: 'web', y: 30 }, { x: 'filas', y: 15 }]`),
      lines(
        '<div style={{ maxWidth: 380 }}>',
        ['  <ChartPie', 'count'],
        '    ariaTitle="Uso por serviço"',
        '    data={data}',
        '    labels={({ datum }) => `${datum.x}: ${datum.y}`}',
        !!v.legend && ['    legendData={data.map((d) => ({ name: `${d.x}: ${d.y}` }))}', 'legend'],
        !!v.legend && '    legendOrientation="vertical"',
        !!v.legend && '    legendPosition="right"',
        !!v.legend && '    padding={{ right: 150 }}',
        '    height={200}',
        '    width={380}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  />',
        '</div>',
      ),
    ),
  props: propTable<ChartPieProps>()([
    { name: 'data', type: '{ x, y }[]', default: '—', description: 'Fatias.' },
    { name: 'labels', type: '({ datum }) => string', default: '—', description: 'Texto da dica.' },
    { name: 'legendData', type: '{ name }[]', default: '—', description: 'Itens da legenda.' },
    { name: 'legendPosition', type: "'bottom' | 'right' …", default: "'right'", description: 'Onde fica a legenda.' },
    { name: 'themeColor', type: 'string', default: '—', description: 'Paleta.' },
  ]),
}

export default doc
