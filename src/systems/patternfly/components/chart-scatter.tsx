import { Chart, ChartAxis, ChartScatter, ChartVoronoiContainer, type ChartScatterProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample } from '../charts'
import { lines } from '../kit'

const points = Array.from({ length: 40 }, (_, i) => {
  const x = 5 + ((i * 37) % 95)
  return { x, y: Math.round(60 + x * 2 + ((i * 53) % 41) - 20) }
})

function Demo({ values }: { values: Values }) {
  return (
    <Box>
      <Chart
        key={JSON.stringify(values)}
        ariaTitle="Carga e tempo de resposta"
        containerComponent={<ChartVoronoiContainer labels={({ datum }) => `carga ${datum.x}% · ${datum.y} ms`} constrainToVisibleArea />}
        height={230}
        width={450}
        domain={{ x: [0, 100], y: [0, 300] }}
        padding={{ top: 10, bottom: 40, left: 45, right: 15 }}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid={values.grid as boolean} />
        <ChartScatter data={points.slice(0, Number(values.count ?? 25))} size={Number(values.size ?? 4)} symbol={(values.symbol ?? 'circle') as 'circle'} />
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('symbol', 'Forma do ponto', 'circle', [['circle', 'Círculo'], ['diamond', 'Losango'], ['square', 'Quadrado'], ['triangleUp', 'Triângulo'], ['star', 'Estrela']], { prop: 'symbol' }),
    range('count', 'Pontos', 25, [5, 40, 5]), range('size', 'Tamanho do ponto', 4, [2, 10, 1], { prop: 'size' }), bool('grid', 'Grade', true, { prop: 'showGrid' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Cada ponto é uma observação: mostra a <b>relação entre duas medidas</b> e os pontos fora da curva.
        </>
      }
      sections={[
        {
          title: 'Sobreposição',
          good: { caption: 'Pontos pequenos o bastante para se distinguirem.', node: <Demo values={{ count: 40, size: 3 }} /> },
          bad: { caption: 'Pontos grandes viram uma mancha.', node: <Demo values={{ count: 40, size: 10 }} /> },
        },
      ]}
      tips={['Rotule os eixos com a unidade.', 'Relação não é causa.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartScatter'],
      lines('const data = [{ x: 10, y: 80 }, { x: 40, y: 135 }, { x: 70, y: 210 }]'),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        '  <Chart',
        '    ariaTitle="Carga e tempo de resposta"',
        '    height={230}',
        '    width={450}',
        '  >',
        '    <ChartAxis />',
        v.grid ? ['    <ChartAxis dependentAxis showGrid />', 'grid'] : ['    <ChartAxis dependentAxis />', 'grid'],
        [`    <ChartScatter data={data} size={${v.size}} symbol="${v.symbol}" />`, v.symbol === 'circle' ? 'size' : 'symbol'],
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartScatterProps>()([
    { name: 'data', type: '{ x, y }[]', default: '—', description: 'Pontos.' },
    { name: 'size', type: 'number | function', default: '—', description: 'Tamanho do ponto.' },
    { name: 'symbol', type: "'circle' | 'diamond' | 'square' | 'star' …", default: "'circle'", description: 'Forma do ponto.' },
  ]),
}

export default doc
