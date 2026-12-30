import { Chart, ChartAxis, ChartBar, ChartGroup, ChartVoronoiContainer, type ChartBarProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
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
        domainPadding={{ x: [30, 25] }}
        padding={{ top: 10, bottom: 70, left: values.horizontal ? 50 : 40, right: 10 }}
        themeColor={palette(values)}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid />
        <ChartGroup horizontal={values.horizontal as boolean} offset={11}>
          {list.map((s) => (
            <ChartBar key={s.name} data={s.data} />
          ))}
        </ChartGroup>
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControl, range('count', 'Séries', 2, [1, 4, 1]), bool('horizontal', 'Barras deitadas', false, { prop: 'horizontal' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Compara <b>categorias pelo comprimento</b> das barras, o que se lê melhor que ângulos.
        </>
      }
      sections={[
        {
          title: 'Grupos',
          good: { caption: 'Poucas séries por grupo.', node: <Demo values={{ count: 2 }} /> },
          bad: { caption: 'Muitas barras finas por grupo dificultam a comparação.', node: <Demo values={{ count: 4 }} /> },
        },
      ]}
      tips={['Barras de mesma largura e espaçamento regular.', 'Para continuidade no tempo, considere linhas; para uso de uma capacidade, o anel de utilização.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartBar', 'ChartGroup'],
      lines("const data = [{ x: 'Jan', y: 3 }, { x: 'Fev', y: 5 }, { x: 'Mar', y: 4 }]"),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <Chart', 'themeColor'],
        '    ariaTitle="Implantações por mês"',
        '    domainPadding={{ x: [30, 25] }}',
        '    height={230}',
        '    width={450}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        '    <ChartAxis dependentAxis showGrid />',
        v.horizontal ? ['    <ChartGroup horizontal offset={11}>', 'horizontal'] : ['    <ChartGroup offset={11}>', 'horizontal'],
        ...Array.from({ length: Number(v.count) }, (): [string, string] => ['      <ChartBar data={data} />', 'count']),
        '    </ChartGroup>',
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartBarProps>()([
    { name: 'data', type: '{ x, y, name? }[]', default: '—', description: 'Valores por categoria.' },
    { name: 'horizontal', type: 'boolean', default: 'false', description: 'Barras deitadas.' },
    { name: 'barWidth', type: 'number', default: '—', description: 'Largura das barras.' },
  ]),
}

export default doc
