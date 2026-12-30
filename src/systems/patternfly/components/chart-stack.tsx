import { Chart, ChartAxis, ChartBar, ChartStack, ChartTooltip, type ChartStackProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, palette, series } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const list = series(Number(values.count ?? 3))
  return (
    <Box>
      <Chart
        key={JSON.stringify(values)}
        ariaTitle="Implantações por mês e serviço"
        legendData={list.map((s) => ({ name: s.name }))}
        legendPosition="bottom"
        height={250}
        width={450}
        domainPadding={{ x: [30, 25] }}
        padding={{ top: 10, bottom: 70, left: values.horizontal ? 50 : 40, right: 10 }}
        themeColor={palette(values)}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid />
        <ChartStack horizontal={values.horizontal as boolean}>
          {list.map((s) => (
            <ChartBar key={s.name} data={s.data.map((d) => ({ ...d, label: `${d.name}: ${d.y}` }))} labelComponent={<ChartTooltip constrainToVisibleArea />} />
          ))}
        </ChartStack>
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControl, range('count', 'Séries', 3, [2, 4, 1]), bool('horizontal', 'Barras deitadas', false, { prop: 'horizontal' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Empilha as séries para mostrar o <b>total e a composição</b> de cada categoria.
        </>
      }
      sections={[
        {
          title: 'Ordem das séries',
          good: { caption: 'A mesma ordem e as mesmas cores em todas as barras, com legenda.', node: <Demo values={{ count: 3 }} /> },
          bad: { caption: 'Para comparar uma série do meio entre meses, a pilha atrapalha: use barras agrupadas.', node: <Demo values={{ count: 4 }} /> },
        },
      ]}
      tips={['A série da base é a mais fácil de comparar: ponha ali a mais importante.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartBar', 'ChartStack'],
      lines("const data = [{ x: 'Jan', y: 3 }, { x: 'Fev', y: 5 }, { x: 'Mar', y: 4 }]"),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <Chart', 'themeColor'],
        '    ariaTitle="Implantações por mês e serviço"',
        '    domainPadding={{ x: [30, 25] }}',
        '    height={250}',
        '    width={450}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        '    <ChartAxis dependentAxis showGrid />',
        v.horizontal ? ['    <ChartStack horizontal>', 'horizontal'] : ['    <ChartStack>', 'horizontal'],
        ...Array.from({ length: Number(v.count) }, (): [string, string] => ['      <ChartBar data={data} />', 'count']),
        '    </ChartStack>',
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartStackProps>()([
    { name: 'horizontal', type: 'boolean', default: 'false', description: 'Pilhas deitadas.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Uma ChartBar (ou ChartArea) por série.' },
  ]),
}

export default doc
