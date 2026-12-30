import Container from '@cloudscape-design/components/container'
import Grid, { type GridProps } from '@cloudscape-design/components/grid'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const definitions: Record<string, GridProps.ElementDefinition[]> = {
  halves: [{ colspan: 6 }, { colspan: 6 }],
  aside: [{ colspan: 8 }, { colspan: 4 }],
  thirds: [{ colspan: 4 }, { colspan: 4 }, { colspan: 4 }],
  responsive: [{ colspan: { default: 12, xs: 6 } }, { colspan: { default: 12, xs: 6 } }],
  offset: [{ colspan: 6, offset: 3 }],
}

const source: Record<string, string> = {
  halves: '[{ colspan: 6 }, { colspan: 6 }]',
  aside: '[{ colspan: 8 }, { colspan: 4 }]',
  thirds: '[{ colspan: 4 }, { colspan: 4 }, { colspan: 4 }]',
  responsive: '[{ colspan: { default: 12, xs: 6 } }, { colspan: { default: 12, xs: 6 } }]',
  offset: '[{ colspan: 6, offset: 3 }]',
}

function Demo({ values }: { values: Values }) {
  const definition = definitions[String(values.layout)]
  return (
    <div className="cs-wide">
      <Grid gridDefinition={definition} disableGutters={values.disableGutters as boolean}>
        {definition.map((d, i) => (
          <Container key={i}>{typeof d.colspan === 'number' ? `${d.colspan} de 12` : 'Toda a largura, ou metade'}</Container>
        ))}
      </Grid>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Divisão', 'aside', [
      ['halves', '6 + 6', 'Duas metades.'],
      ['aside', '8 + 4', 'Principal e apoio.'],
      ['thirds', '4 + 4 + 4', 'Três partes iguais.'],
      ['responsive', 'Responsiva', 'Empilha em telas estreitas.'],
      ['offset', 'Deslocada', 'Centralizada com recuo.'],
    ]),
    bool('disableGutters', 'Sem espaço entre colunas'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Divide a largura em <b>12 colunas</b> para arranjos assimétricos. Para colunas iguais de dados, o Column layout é
          mais simples.
        </>
      }
      sections={[
        {
          title: 'Telas estreitas',
          good: { caption: 'Colunas que empilham quando falta espaço.', node: <Demo values={{ layout: 'responsive' }} /> },
          bad: { caption: 'Três colunas fixas ficam apertadas.', node: <Demo values={{ layout: 'thirds' }} /> },
        },
      ]}
      tips={['Confira a leitura em janelas de 320 px de largura.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Grid', 'Container'],
      body: [
        '<Grid',
        line(`  gridDefinition={${source[String(v.layout)]}}`, 'layout'),
        on('disableGutters', v.disableGutters, '  disableGutters'),
        '>',
        ...definitions[String(v.layout)].map((_, i) => `  <Container>Coluna ${i + 1}</Container>`),
        '</Grid>',
      ],
    }),
  props: propTable<GridProps>()([
    { name: 'gridDefinition', type: 'ReadonlyArray<{ colspan; offset; pull; push }>', default: '[]', description: 'Largura e posição de cada filho; aceita valores por largura de tela.' },
    { name: 'disableGutters', type: 'boolean', default: 'false', description: 'Sem espaço entre colunas.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um elemento por definição.' },
  ]),
}

export default doc
