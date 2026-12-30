import { ChartDonut, ChartLegend, type ChartLegendProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, palette, seriesNames } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const vertical = values.orientation === 'vertical'
  const count = Number(values.count ?? 3)
  const data = seriesNames.slice(0, count).map((n, i) => ({ name: values.values ? `${n}: ${[45, 30, 15, 10][i]}%` : n }))
  return (
    <Box width={350} height={vertical ? count * 30 + 30 : 60}>
      <ChartLegend key={JSON.stringify(values)} data={data} orientation={vertical ? 'vertical' : 'horizontal'} title={values.title ? 'Serviços' : undefined} height={vertical ? count * 30 + 30 : 60} width={350} themeColor={palette(values)} />
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    colorControl,
    choice('orientation', 'Disposição', 'horizontal', [['horizontal', 'Em linha'], ['vertical', 'Em coluna']], { prop: 'orientation' }),
    range('count', 'Itens', 3, [2, 4, 1]),
    bool('values', 'Valores na legenda', true),
    bool('title', 'Título', false, { prop: 'title' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Liga cada <b>cor a uma série</b>. Pode vir embutida no gráfico (legendData) ou solta, como aqui.
        </>
      }
      sections={[
        {
          title: 'Quando há legenda',
          good: {
            caption: 'Mais de uma cor pede legenda, de preferência com o valor.',
            node: (
              <Box width={300}>
                <ChartDonut ariaTitle="Exemplo com legenda" data={[{ x: 'api', y: 70 }, { x: 'web', y: 30 }]} legendData={[{ name: 'api: 70%' }, { name: 'web: 30%' }]} legendOrientation="vertical" legendPosition="right" height={150} width={300} padding={{ right: 140 }} />
              </Box>
            ),
          },
          bad: {
            caption: 'Cores sem legenda obrigam a adivinhar.',
            node: (
              <Box width={150}>
                <ChartDonut ariaTitle="Exemplo sem legenda" data={[{ x: 'api', y: 70 }, { x: 'web', y: 30 }]} height={150} width={150} />
              </Box>
            ),
          },
        },
      ]}
      tips={['Com séries sobrepostas, uma legenda interativa ajuda a isolar cada uma.', 'Sem espaço ao lado, ponha embaixo.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartLegend'],
      [],
      lines(
        v.orientation === 'vertical' ? [`<div style={{ width: 350, height: ${Number(v.count) * 30 + 30} }}>`, 'orientation'] : ['<div style={{ width: 350, height: 60 }}>', 'orientation'],
        ['  <ChartLegend', 'count'],
        [`    data={[${seriesNames.slice(0, Number(v.count)).map((n, i) => `{ name: '${v.values ? `${n}: ${[45, 30, 15, 10][i]}%` : n}' }`).join(', ')}]}`, v.values ? 'values' : 'count'],
        v.orientation === 'vertical' && ['    orientation="vertical"', 'orientation'],
        !!v.title && ['    title="Serviços"', 'title'],
        [`    height={${v.orientation === 'vertical' ? Number(v.count) * 30 + 30 : 60}}`, 'orientation'],
        '    width={350}',
        [`    themeColor="${v.themeColor}"`, 'themeColor'],
        '  />',
        '</div>',
      ),
    ),
  props: propTable<ChartLegendProps>()([
    { name: 'data', type: '{ name, symbol? }[]', default: '—', description: 'Itens.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Disposição.' },
    { name: 'title', type: 'string | string[]', default: '—', description: 'Título da legenda.' },
    { name: 'itemsPerRow', type: 'number', default: '—', description: 'Quebra em linhas ou colunas.' },
    { name: 'responsive', type: 'boolean', default: 'true', description: 'Acompanha a largura.' },
  ]),
}

export default doc
