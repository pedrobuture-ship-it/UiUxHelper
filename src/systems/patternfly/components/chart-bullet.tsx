import { ChartBullet, type ChartBulletProps } from '@patternfly/react-charts/victory'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Box, chartExample } from '../charts'
import { lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const used = Number(values.used ?? 55)
  return (
    <Box>
      <ChartBullet
        key={JSON.stringify(values)}
        ariaTitle="Uso de armazenamento"
        title="Armazenamento"
        titlePosition="top-left"
        subTitle="em %"
        primarySegmentedMeasureData={[{ name: 'Usado', y: used }]}
        primarySegmentedMeasureLegendData={[{ name: 'Usado' }]}
        qualitativeRangeData={values.ranges ? [{ name: 'Normal', y: 60 }, { name: 'Atenção', y: 85 }] : undefined}
        qualitativeRangeLegendData={values.ranges ? [{ name: 'Normal' }, { name: 'Atenção' }] : undefined}
        comparativeWarningMeasureData={values.target ? [{ name: 'Meta', y: 80 }] : undefined}
        comparativeWarningMeasureLegendData={values.target ? [{ name: 'Meta' }] : undefined}
        labels={({ datum }) => `${datum.name}: ${datum.y}`}
        legendPosition="bottom-left"
        maxDomain={{ y: 100 }}
        constrainToVisibleArea
        height={170}
        width={450}
        padding={{ top: 45, bottom: 60, left: 10, right: 20 }}
      />
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [range('used', 'Valor medido', 55, [0, 100, 5], { prop: 'primarySegmentedMeasureData' }), bool('ranges', 'Faixas qualitativas', true, { prop: 'qualitativeRangeData' }), bool('target', 'Marca de meta', true, { prop: 'comparativeWarningMeasureData' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma barra com <b>faixas e marca de meta</b>: desempenho ou uso medido contra referências, em pouco espaço.
        </>
      }
      sections={[
        {
          title: 'Referência',
          good: { caption: 'Faixas e meta dão sentido ao número.', node: <Demo values={{ used: 70, ranges: true, target: true }} /> },
          bad: { caption: 'Sem referência, é só uma barra.', node: <Demo values={{ used: 70 }} /> },
        },
      ]}
      tips={['Serve a usos parecidos com o anel de utilização; pese o espaço e a necessidade de ver falta e excesso.']}
    />
  ),
  code: (v) =>
    chartExample(
      ['ChartBullet'],
      [],
      lines(
        '<div style={{ maxWidth: 450 }}>',
        ['  <ChartBullet', 'used'],
        '    ariaTitle="Uso de armazenamento"',
        '    title="Armazenamento"',
        '    titlePosition="top-left"',
        [`    primarySegmentedMeasureData={[{ name: 'Usado', y: ${v.used} }]}`, 'used'],
        !!v.ranges && ["    qualitativeRangeData={[{ name: 'Normal', y: 60 }, { name: 'Atenção', y: 85 }]}", 'ranges'],
        !!v.target && ["    comparativeWarningMeasureData={[{ name: 'Meta', y: 80 }]}", 'target'],
        '    maxDomain={{ y: 100 }}',
        '    height={170}',
        '    width={450}',
        '    padding={{ top: 45, bottom: 60, left: 10, right: 20 }}',
        '  />',
        '</div>',
      ),
    ),
  props: propTable<ChartBulletProps>()([
    { name: 'primarySegmentedMeasureData', type: '{ name, y }[]', default: '—', description: 'Valor medido.' },
    { name: 'qualitativeRangeData', type: '{ name, y }[]', default: '—', description: 'Faixas de fundo.' },
    { name: 'comparativeWarningMeasureData', type: '{ name, y }[]', default: '—', description: 'Marca de referência em tom de alerta.' },
    { name: 'comparativeErrorMeasureData', type: '{ name, y }[]', default: '—', description: 'Marca em tom de erro.' },
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'horizontal', type: 'boolean', default: 'true', description: 'Deitado ou em pé.' },
  ]),
}

export default doc
