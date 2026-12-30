import { ChartDonut, type ChartDonutProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, palette, shares } from '../charts'
import { attr, lines } from '../kit'

const many = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].map((x, i) => ({ x, y: 5 + i }))

function Demo({ values }: { values: Values }) {
  const data = values.many ? many : shares.slice(0, Number(values.count ?? 4))
  return (
    <Box width={350} height={230}>
      <ChartDonut
        key={JSON.stringify(values)}
        ariaTitle="Uso por serviço"
        data={data}
        labels={({ datum }) => `${datum.x}: ${datum.y}%`}
        legendData={values.legend ? data.map((d) => ({ name: `${d.x}: ${d.y}%` })) : undefined}
        legendOrientation="vertical"
        legendPosition="right"
        constrainToVisibleArea
        title={String(values.title ?? '100')}
        subTitle={String(values.subTitle ?? 'GB')}
        height={230}
        width={350}
        padding={{ top: 0, bottom: 0, left: 0, right: values.legend ? 120 : 0 }}
        themeColor={palette(values)}
      />
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    colorControl,
    txt('title', 'Número no centro', '100', { prop: 'title' }),
    txt('subTitle', 'Legenda do número', 'GB', { prop: 'subTitle' }),
    range('count', 'Fatias', 4, [2, 4, 1]),
    bool('legend', 'Legenda', true, { prop: 'legendData' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um anel que compara partes de um todo, com o <b>número principal no centro</b>.
        </>
      }
      sections={[
        {
          title: 'Quantas categorias',
          good: { caption: 'Até seis categorias.', node: <Demo values={{ count: 3, title: '90', subTitle: 'GB', legend: true }} /> },
          bad: { caption: 'Nove fatias já não se distinguem.', node: <Demo values={{ many: true, title: '81', subTitle: 'GB' }} /> },
        },
      ]}
      tips={['Escolha entre percentual e valor conforme o que a pessoa precisa saber.', 'O PatternFly deixa um respiro entre as fatias.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartDonut'],
      lines(`const data = [{ x: 'api', y: 45 }, { x: 'web', y: 30 }, { x: 'filas', y: 15 }]`),
      lines(
        '<div style={{ width: 350, height: 230 }}>',
        ['  <ChartDonut', 'count'],
        '    ariaTitle="Uso por serviço"',
        '    data={data}',
        '    labels={({ datum }) => `${datum.x}: ${datum.y}%`}',
        !!v.legend && ['    legendData={data.map((d) => ({ name: `${d.x}: ${d.y}%` }))}', 'legend'],
        !!v.legend && '    legendOrientation="vertical"',
        !!v.legend && '    legendPosition="right"',
        !!v.legend && '    padding={{ right: 120 }}',
        [`    title=${attr(v.title)}`, 'title'],
        [`    subTitle=${attr(v.subTitle)}`, 'subTitle'],
        '    height={230}',
        '    width={350}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  />',
        '</div>',
      ),
    ),
  props: propTable<ChartDonutProps>()([
    { name: 'data', type: '{ x, y }[]', default: '—', description: 'Fatias.' },
    { name: 'title', type: 'string', default: '—', description: 'Número no centro.' },
    { name: 'subTitle', type: 'string', default: '—', description: 'Texto abaixo do número.' },
    { name: 'labels', type: '({ datum }) => string', default: '—', description: 'Texto da dica.' },
    { name: 'legendData', type: '{ name }[]', default: '—', description: 'Legenda.' },
    { name: 'innerRadius', type: 'number', default: '—', description: 'Raio do furo.' },
  ]),
}

export default doc
