import KeyValuePairs, { type KeyValuePairsProps } from '@cloudscape-design/components/key-value-pairs'
import Link from '@cloudscape-design/components/link'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import { line, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

function pairs(v: Values): KeyValuePairsProps.Item[] {
  const list: KeyValuePairsProps.Pair[] = [
    { label: 'Estado', value: v.status ? <StatusIndicator>Ativa</StatusIndicator> : 'Ativa' },
    { label: 'Tipo', value: 'Padrão' },
    { label: 'Retenção', value: '4 dias', info: v.info ? <Link variant="info">Info</Link> : undefined },
    { label: 'Fila de falhas', value: v.empty ? '-' : 'pedidos-falhas' },
  ]
  return v.groups
    ? [
        { type: 'group', title: 'Geral', items: list.slice(0, 2) },
        { type: 'group', title: 'Mensagens', items: list.slice(2) },
      ]
    : list
}

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation>
      <KeyValuePairs columns={Number(values.columns)} items={pairs(values)} />
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('columns', 'Colunas', 2, [1, 4, 1]),
    bool('groups', 'Em grupos', false, { prop: 'items' }),
    bool('status', 'Estado com indicador', true, { prop: 'items' }),
    bool('info', 'Link "Info"', false, { prop: 'items' }),
    bool('empty', 'Um valor vazio', false, { prop: 'items' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Atributos de <b>um item</b>: rótulo seguido do valor, em colunas. É o miolo de uma página de detalhes.
        </>
      }
      sections={[
        {
          title: 'Valores vazios',
          good: { caption: 'Um hífen marca o que não tem valor.', node: <Demo values={{ columns: 2, empty: true }} /> },
          bad: { caption: 'Colunas demais quebram os rótulos.', node: <Demo values={{ columns: 4, status: true }} /> },
        },
      ]}
      tips={['Se o rótulo não bastar, ofereça um link "Info".', 'Dê título aos grupos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['KeyValuePairs', ...(v.status ? ['StatusIndicator'] : []), ...(v.info ? ['Link'] : [])],
      body: [
        '<KeyValuePairs',
        line(`  columns={${v.columns}}`, 'columns'),
        '  items={[',
        on('groups', v.groups, "    { type: 'group', title: 'Geral', items: ["),
        v.status ? line("    { label: 'Estado', value: <StatusIndicator>Ativa</StatusIndicator> },", 'status') : "    { label: 'Estado', value: 'Ativa' },",
        "    { label: 'Tipo', value: 'Padrão' },",
        on('groups', v.groups, '    ] },'),
        on('groups', v.groups, "    { type: 'group', title: 'Mensagens', items: ["),
        line(`    { label: 'Retenção', value: '4 dias'${v.info ? ', info: <Link variant="info">Info</Link>' : ''} },`, v.info ? 'info' : undefined),
        line(`    { label: 'Fila de falhas', value: '${v.empty ? '-' : 'pedidos-falhas'}' },`, v.empty ? 'empty' : undefined),
        on('groups', v.groups, '    ] },'),
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<KeyValuePairsProps>()([
    { name: 'items', type: "ReadonlyArray<{ label; value; info } | { type: 'group'; title; items }>", default: '—', description: 'Pares ou grupos de pares.' },
    { name: 'columns', type: 'number', default: '1', description: 'Colunas, no máximo.' },
    { name: 'minColumnWidth', type: 'number', default: '150', description: 'Largura mínima de cada coluna.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome da lista.' },
  ]),
}

export default doc
