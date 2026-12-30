import { Chart, ChartAxis, ChartBar, ChartCursorTooltip, ChartGroup, ChartTooltip, ChartVoronoiContainer, createContainer, type ChartTooltipProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControlFrom, palette, series } from '../charts'
import { lines } from '../kit'

const Cursor = createContainer('voronoi', 'cursor')

function Demo({ values }: { values: Values }) {
  const list = series(2)
  const unit = values.unit ? ' implantações' : ''
  const label = ({ datum }: { datum: { name: string; y: number; x: string } }) => (values.unit ? `${datum.name}, ${datum.x}: ${datum.y}${unit}` : `${datum.y}`)
  return (
    <Box>
      <Chart
        key={JSON.stringify(values)}
        ariaTitle="Implantações por mês"
        containerComponent={
          values.mode === 'cursor' ? (
            <Cursor cursorDimension="x" labels={label} labelComponent={<ChartCursorTooltip />} voronoiDimension="x" mouseFollowTooltips />
          ) : values.mode === 'bar' ? undefined : (
            <ChartVoronoiContainer labels={label} constrainToVisibleArea />
          )
        }
        legendData={list.map((s) => ({ name: s.name }))}
        legendPosition="bottom"
        height={230}
        width={450}
        domainPadding={{ x: [30, 25] }}
        padding={{ top: 20, bottom: 70, left: 40, right: 10 }}
        themeColor={palette(values)}
      >
        <ChartAxis />
        <ChartAxis dependentAxis showGrid />
        <ChartGroup offset={14}>
          {list.map((s) =>
            values.mode === 'bar' ? (
              <ChartBar key={s.name} data={s.data.map((d) => ({ ...d, label: label({ datum: d }) }))} labelComponent={<ChartTooltip constrainToVisibleArea />} />
            ) : (
              <ChartBar key={s.name} data={s.data} />
            ),
          )}
        </ChartGroup>
      </Chart>
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    colorControlFrom('multiUnordered'),
    choice('mode', 'Como aparece', 'voronoi', [['voronoi', 'Ponto mais próximo'], ['bar', 'Sobre a barra'], ['cursor', 'Cursor com as duas séries']], { prop: 'flyoutComponent' }),
    bool('unit', 'Texto com série e unidade', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra o <b>valor exato</b> do que está sob o cursor, sem poluir o gráfico com rótulos.
        </>
      }
      sections={[
        {
          title: 'Texto da dica',
          good: { caption: 'Série, momento, valor e unidade. Passe o mouse.', node: <Demo values={{ mode: 'voronoi', unit: true }} /> },
          bad: { caption: 'Um número solto obriga a procurar a legenda.', node: <Demo values={{ mode: 'voronoi' }} /> },
        },
      ]}
      tips={['O que aparece na dica precisa ser alcançável de outro modo (tabela) para quem não usa mouse.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['Chart', 'ChartAxis', 'ChartBar', ...(v.mode === 'voronoi' ? ['ChartVoronoiContainer'] : v.mode === 'bar' ? ['ChartTooltip'] : ['ChartCursorTooltip', 'createContainer'])],
      lines(
        "const data = [{ name: 'api', x: 'Jan', y: 3 }, { name: 'api', x: 'Fev', y: 5 }]",
        v.unit ? ['const label = ({ datum }: { datum: { name: string; y: number } }) => `${datum.name}: ${datum.y} implantações`', 'unit'] : ['const label = ({ datum }: { datum: { y: number } }) => `${datum.y}`', 'unit'],
        v.mode === 'cursor' && ["const Cursor = createContainer('voronoi', 'cursor')", 'mode'],
      ),
      lines(
        '<div style={{ maxWidth: 450 }}>',
        '  <Chart',
        '    ariaTitle="Implantações por mês"',
        v.mode === 'voronoi' && ['    containerComponent={<ChartVoronoiContainer labels={label} constrainToVisibleArea />}', 'mode'],
        v.mode === 'cursor' && ['    containerComponent={<Cursor cursorDimension="x" voronoiDimension="x" labels={label} labelComponent={<ChartCursorTooltip />} />}', 'mode'],
        '    domainPadding={{ x: [30, 25] }}',
        '    height={230}',
        '    width={450}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartAxis />',
        '    <ChartAxis dependentAxis showGrid />',
        v.mode === 'bar' ? ['    <ChartBar data={data.map((d) => ({ ...d, label: label({ datum: d }) }))} labelComponent={<ChartTooltip constrainToVisibleArea />} />', 'mode'] : ['    <ChartBar data={data} />', 'mode'],
        '  </Chart>',
        '</div>',
      ),
    ),
  props: propTable<ChartTooltipProps>()([
    { name: 'constrainToVisibleArea', type: 'boolean', default: 'false', description: 'Não deixa a dica sair do gráfico.' },
    { name: 'flyoutStyle', type: 'object', default: '—', description: 'Estilo do balão.' },
    { name: 'pointerLength', type: 'number', default: '—', description: 'Tamanho da ponta.' },
    { name: 'orientation', type: "'top' | 'bottom' | 'left' | 'right'", default: '—', description: 'Lado do balão.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Sempre visível.' },
  ]),
}

export default doc
