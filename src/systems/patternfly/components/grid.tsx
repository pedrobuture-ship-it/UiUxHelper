import { Grid, GridItem, type GridProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

const layouts: Record<string, number[]> = { '8-4': [8, 4], '6-6': [6, 6], '4-4-4': [4, 4, 4], '3-9': [3, 9], '12': [12] }

function Demo({ values }: { values: Values }) {
  const spans = layouts[String(values.layout ?? '8-4')]
  return (
    <div className="ptf-full">
      <Grid key={JSON.stringify(values)} hasGutter={values.hasGutter as boolean}>
        {[...Array(Number(values.rows ?? 1))].flatMap((_, r) =>
          spans.map((s, i) => (
            <GridItem key={`${r}-${i}`} span={s as 4}>
              <Block style={{ minHeight: 56 }}>{s}</Block>
            </GridItem>
          )),
        )}
      </Grid>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Colunas ocupadas', '8-4', Object.keys(layouts).map((k) => [k, k.replace(/-/g, ' + ')] as [string, string]), { prop: 'span' }),
    range('rows', 'Linhas', 2, [1, 4, 1]),
    bool('hasGutter', 'Espaço entre itens', true, { prop: 'hasGutter' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Grade de <b>12 colunas</b>: cada item diz quantas ocupa, por largura de tela.
        </>
      }
      sections={[
        {
          title: 'Proporção',
          good: { caption: 'O conteúdo principal ocupa mais colunas que o apoio.', node: <Demo values={{ layout: '8-4', hasGutter: true }} /> },
          bad: { caption: 'Um conteúdo longo numa fatia estreita fica espremido.', node: <Demo values={{ layout: '3-9', hasGutter: true }} /> },
        },
      ]}
      tips={['Sem precisar de rigidez, o Flex costuma ser mais simples.', 'Itens iguais que só precisam quebrar: Gallery.', 'No celular, deixe cada item com 12 colunas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Grid', 'GridItem'],
      body: lines(
        ['<Grid', 'layout'],
        !!v.hasGutter && ['  hasGutter', 'hasGutter'],
        '>',
        ...[...Array(Number(v.rows))].flatMap((_, r) => layouts[String(v.layout)].map((s): [string, string] => [`  <GridItem span={12} md={${s}}>${s} colunas</GridItem>`, r ? 'rows' : 'layout'])),
        '</Grid>',
      ),
    }),
  props: propTable<GridProps>()([
    { name: 'hasGutter', type: 'boolean', default: 'false', description: 'Espaço entre os itens.' },
    { name: 'span', type: '1 … 12', default: '—', description: 'Colunas de todos os itens (cada GridItem pode ter o seu).' },
    { name: 'sm', type: '1 … 12', default: '—', description: 'A partir de telas pequenas.' },
    { name: 'md', type: '1 … 12', default: '—', description: 'A partir de telas médias.' },
    { name: 'lg', type: '1 … 12', default: '—', description: 'A partir de telas grandes.' },
    { name: 'xl', type: '1 … 12', default: '—', description: 'A partir de telas muito grandes.' },
  ]),
}

export default doc
