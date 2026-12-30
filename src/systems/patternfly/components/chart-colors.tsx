import { ChartDonut, type ChartDonutProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControl, palette } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const count = Number(values.count ?? 5)
  const data = Array.from({ length: count }, (_, i) => ({ x: `Série ${i + 1}`, y: 10 }))
  return (
    <Box width={260}>
      <ChartDonut key={JSON.stringify(values)} ariaTitle="Cores da paleta" data={data} themeColor={palette(values)} width={260} height={260} title={String(count)} subTitle="cores" labels={({ datum }) => datum.x} />
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControl, range('count', 'Séries', 5, [1, 12, 1])],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Os gráficos têm <b>tokens de cor próprios</b>, separados dos da interface, em famílias de uma cor ou misturadas.
        </>
      }
      sections={[
        {
          title: 'Quantas famílias',
          good: { caption: 'Poucas séries numa só família ficam harmônicas e ordenadas.', node: <Demo values={{ themeColor: 'blue', count: 4 }} /> },
          bad: { caption: 'Doze fatias: tons vizinhos se confundem.', node: <Demo values={{ themeColor: 'blue', count: 12 }} /> },
        },
      ]}
      tips={['Use primeiro os tons base de cada família; só depois alterne claro e escuro.', 'Reserve as cores de estado para estado.', 'Não dependa só da cor: ponha legenda e rótulos.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartDonut'],
      lines([`const data = [${Array.from({ length: Math.min(Number(v.count), 3) }, (_, i) => `{ x: 'Série ${i + 1}', y: 10 }`).join(', ')}]`, 'count']),
      lines('<div style={{ width: 260 }}>', ['  <ChartDonut', 'themeColor'], '    ariaTitle="Uso por serviço"', '    data={data}', [`    themeColor="${v.themeColor}"`, 'themeColor'], '    width={260}', '    height={260}', '  />', '</div>'),
    ),
  props: propTable<ChartDonutProps>()([
    { name: 'themeColor', type: "'blue' | 'green' | 'multiOrdered' | 'multiUnordered' …", default: '—', description: 'Paleta do gráfico (vale em todos os gráficos).' },
    { name: 'colorScale', type: 'string[]', default: '—', description: 'Lista própria de cores, no lugar da paleta.' },
    { name: 'hasPatterns', type: 'boolean | boolean[]', default: 'false', description: 'Preenche com padrões, além da cor.' },
  ]),
}

export default doc
