import { ChartDonutThreshold, ChartDonutUtilization, type ChartDonutUtilizationProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample, colorControlFrom, palette } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const used = Number(values.used ?? 45)
  const utilization = (
    <ChartDonutUtilization
      data={{ x: 'Disco usado', y: used }}
      labels={({ datum }) => (datum.x ? `${datum.x}: ${datum.y}%` : null)}
      title={`${used}%`}
      subTitle="do disco"
      themeColor={values.thresholds ? undefined : palette(values)}
      thresholds={values.thresholds ? [{ value: 60 }, { value: 90 }] : undefined}
      constrainToVisibleArea
    />
  )
  return (
    <Box width={230} height={230}>
      {values.thresholds ? (
        <ChartDonutThreshold key={JSON.stringify(values)} ariaTitle="Uso do disco" data={[{ x: 'Atenção em', y: 60 }, { x: 'Perigo em', y: 90 }]} labels={({ datum }) => (datum.x ? `${datum.x} ${datum.y}%` : null)} constrainToVisibleArea height={230} width={230}>
          {utilization}
        </ChartDonutThreshold>
      ) : (
        <ChartDonutUtilization
          key={JSON.stringify(values)}
          ariaTitle="Uso do disco"
          data={{ x: 'Disco usado', y: used }}
          labels={({ datum }) => (datum.x ? `${datum.x}: ${datum.y}%` : null)}
          title={`${used}%`}
          subTitle="do disco"
          themeColor={palette(values)}
          constrainToVisibleArea
          height={230}
          width={230}
        />
      )}
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [colorControlFrom('blue'), range('used', 'Uso em %', 45, [0, 100, 5], { prop: 'data' }), bool('thresholds', 'Limites de atenção e perigo', false, { prop: 'thresholds' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um anel que mostra <b>quanto de uma capacidade está em uso</b>, opcionalmente com os limites marcados em volta.
        </>
      }
      sections={[
        {
          title: 'Limites',
          good: { caption: 'Quando há um ponto de alerta, ele aparece no anel externo e muda a cor.', node: <Demo values={{ used: 75, thresholds: true }} /> },
          bad: { caption: 'Disco quase cheio em azul não avisa ninguém.', node: <Demo values={{ used: 95, themeColor: 'blue' }} /> },
        },
      ]}
      tips={['Uma medida por anel.', 'O trecho livre fica neutro.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartDonutUtilization', ...(v.thresholds ? ['ChartDonutThreshold'] : [])],
      [],
      lines(
        '<div style={{ width: 230, height: 230 }}>',
        !!v.thresholds && ["  <ChartDonutThreshold ariaTitle=\"Uso do disco\" data={[{ x: 'Atenção em', y: 60 }, { x: 'Perigo em', y: 90 }]} height={230} width={230}>", 'thresholds'],
        ['  <ChartDonutUtilization', 'used'],
        '    ariaTitle="Uso do disco"',
        [`    data={{ x: 'Disco usado', y: ${v.used} }}`, 'used'],
        [`    title="${v.used}%"`, 'used'],
        '    subTitle="do disco"',
        !!v.thresholds && ['    thresholds={[{ value: 60 }, { value: 90 }]}', 'thresholds'],
        !v.thresholds && [`    themeColor="${v.themeColor}"`, 'themeColor'],
        !v.thresholds && '    height={230}',
        !v.thresholds && '    width={230}',
        '  />',
        !!v.thresholds && '  </ChartDonutThreshold>',
        '</div>',
      ),
    ),
  props: propTable<ChartDonutUtilizationProps>()([
    { name: 'data', type: '{ x, y }', default: '—', description: 'Quanto está em uso (0 a 100).' },
    { name: 'thresholds', type: '{ value, color? }[]', default: '—', description: 'A partir de quanto a cor muda.' },
    { name: 'title', type: 'string', default: '—', description: 'Número no centro.' },
    { name: 'subTitle', type: 'string', default: '—', description: 'Texto abaixo.' },
    { name: 'invert', type: 'boolean', default: 'false', description: 'Para quando pouco é o problema.' },
  ]),
}

export default doc
