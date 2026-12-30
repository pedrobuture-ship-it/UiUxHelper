import { ChartArea, ChartGroup, ChartThreshold, ChartVoronoiContainer, type ChartGroupProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControlFrom, palette } from '../charts'
import { lines } from '../kit'

const history = [3, 4, 3, 6, 5, 7, 6, 9, 7, 8, 6, 10].map((y, x) => ({ name: 'Uso', x: x + 1, y }))

function Demo({ values }: { values: Values }) {
  const points = history.slice(0, Number(values.points ?? 12))
  return (
    <Box width={300}>
      <ChartGroup
        key={JSON.stringify(values)}
        ariaTitle="Uso de CPU nas últimas horas"
        containerComponent={<ChartVoronoiContainer labels={({ datum }) => `${datum.name}: ${datum.y}`} constrainToVisibleArea />}
        height={70}
        width={300}
        maxDomain={{ y: 12 }}
        minDomain={{ y: 0 }}
        padding={4}
        themeColor={palette(values)}
      >
        <ChartArea data={points} />
        {!!values.threshold && <ChartThreshold data={points.map((p) => ({ ...p, name: 'Limite', y: 8 }))} />}
      </ChartGroup>
      {!!values.label && <small>CPU nas últimas {points.length} horas</small>}
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControlFrom('blue'), range('points', 'Pontos', 12, [4, 12, 1]), bool('label', 'Rótulo', true), bool('threshold', 'Linha de limite', false)],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um gráfico minúsculo, sem eixos, que mostra <b>a forma da tendência</b> numa tabela, relatório ou painel.
        </>
      }
      sections={[
        {
          title: 'Contexto',
          good: { caption: 'Com um rótulo embaixo ou ao lado, sabe-se o que é.', node: <Demo values={{ themeColor: 'blue', label: true }} /> },
          bad: { caption: 'Solto, não diz nada.', node: <Demo values={{ themeColor: 'blue' }} /> },
        },
      ]}
      tips={['Sem eixo x nem y.', 'Para ler valores exatos, ofereça o gráfico completo.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartArea', 'ChartGroup', ...(v.threshold ? ['ChartThreshold'] : [])],
      lines('const data = [{ x: 1, y: 3 }, { x: 2, y: 4 }, { x: 3, y: 6 }, { x: 4, y: 5 }]'),
      lines(
        '<div style={{ maxWidth: 300 }}>',
        ['  <ChartGroup', 'points'],
        '    ariaTitle="Uso de CPU nas últimas horas"',
        '    height={70}',
        '    width={300}',
        '    padding={4}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  >',
        '    <ChartArea data={data} />',
        !!v.threshold && ['    <ChartThreshold data={data.map((p) => ({ x: p.x, y: 8 }))} />', 'threshold'],
        '  </ChartGroup>',
        !!v.label && ['  <small>CPU nas últimas horas</small>', 'label'],
        '</div>',
      ),
    ),
  props: propTable<ChartGroupProps>()([
    { name: 'height', type: 'number', default: '—', description: 'Altura do desenho.' },
    { name: 'width', type: 'number', default: '—', description: 'Largura do desenho.' },
    { name: 'padding', type: 'number | object', default: '—', description: 'Margem interna.' },
    { name: 'containerComponent', type: 'ReactElement', default: '—', description: 'Por exemplo, o contêiner com dicas.' },
  ]),
}

export default doc
