import Box from '@cloudscape-design/components/box'
import ColumnLayout, { type ColumnLayoutProps } from '@cloudscape-design/components/column-layout'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const pairs = [
  ['Tipo', 'Padrão'],
  ['Região', 'Sul'],
  ['Retenção', '4 dias'],
  ['Criptografia', 'Ligada'],
]

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-wide">
      <ColumnLayout
        columns={Number(values.columns)}
        borders={values.borders as ColumnLayoutProps['borders']}
        variant={values.variant as ColumnLayoutProps['variant']}
        disableGutters={values.disableGutters as boolean}
      >
        {pairs.map(([key, value]) => (
          <div key={key}>
            <Box variant="awsui-key-label">{key}</Box>
            <div>{value}</div>
          </div>
        ))}
      </ColumnLayout>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('columns', 'Colunas', 4, [1, 4, 1]),
    choice('borders', 'Linhas', 'none', [
      ['none', 'Nenhuma', 'Só espaço.'],
      ['vertical', 'Verticais', 'Entre colunas.'],
      ['horizontal', 'Horizontais', 'Entre linhas.'],
      ['all', 'Todas', 'Nos dois sentidos.'],
    ]),
    choice('variant', 'Variante', 'default', [
      ['default', 'Padrão', 'Conteúdo qualquer.'],
      ['text-grid', 'Grade de texto', 'Para pares de rótulo e valor.'],
    ]),
    bool('disableGutters', 'Sem espaço entre colunas'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Distribui o conteúdo em <b>colunas iguais</b> que se empilham quando a área estreita. Para rótulos e valores,
          Key-value pairs já traz a marcação pronta.
        </>
      }
      sections={[
        {
          title: 'Número de colunas',
          good: { caption: 'Colunas com largura para ler.', node: <Demo values={{ columns: 2, borders: 'vertical', variant: 'text-grid' }} /> },
          bad: { caption: 'Colunas demais quebram os valores.', node: <Demo values={{ columns: 4, borders: 'all', variant: 'default' }} /> },
        },
      ]}
      tips={['Deixe o conteúdo decidir o número de colunas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColumnLayout'],
      body: [
        '<ColumnLayout',
        on('columns', Number(v.columns) !== 1, `  columns={${v.columns}}`),
        on('borders', v.borders !== 'none', `  borders="${v.borders}"`),
        on('variant', v.variant !== 'default', `  variant="${v.variant}"`),
        on('disableGutters', v.disableGutters, '  disableGutters'),
        '>',
        ...pairs.map(([key, value]) => `  <div>${key}: ${value}</div>`),
        '</ColumnLayout>',
      ],
    }),
  props: propTable<ColumnLayoutProps>()([
    { name: 'columns', type: 'number', default: '1', description: 'Número de colunas.' },
    { name: 'minColumnWidth', type: 'number', default: '—', description: 'Largura mínima antes de quebrar.' },
    { name: 'borders', type: "'none' | 'vertical' | 'horizontal' | 'all'", default: "'none'", description: 'Linhas divisórias.' },
    { name: 'variant', type: "'default' | 'text-grid'", default: "'default'", description: 'Espaçamento para texto.' },
    { name: 'disableGutters', type: 'boolean', default: 'false', description: 'Sem espaço entre colunas.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um elemento por célula.' },
  ]),
}

export default doc
