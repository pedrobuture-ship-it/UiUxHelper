import { ActionButton, ActionBar, Cell, Column, Row, TableBody, TableHeader, TableView, Text, type SortDescriptor } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import Delete from '@react-spectrum/s2/icons/Delete'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const invoices = [
  { id: 'a', client: 'Padaria Aurora', due: '2026-03-05', total: 420 },
  { id: 'b', client: 'Oficina Central', due: '2026-03-18', total: 1280.5 },
  { id: 'c', client: 'Studio Lume', due: '2026-04-02', total: 96 },
  { id: 'd', client: 'Mercado Sol', due: '2026-04-11', total: 3105.75 },
]

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const date = (iso: string) => iso.split('-').reverse().join('/')

function Demo({ v }: { v: Partial<Values> }) {
  const [sort, setSort] = useState<SortDescriptor>({ column: 'client', direction: 'ascending' })
  const key = sort.column as 'client' | 'due' | 'total'
  const rows = [...invoices].sort((a, b) => (a[key] > b[key] ? 1 : -1) * (sort.direction === 'ascending' ? 1 : -1))
  return (
    <TableView
      aria-label="Faturas"
      density={(v.density ?? 'regular') as 'regular'}
      isQuiet={v.isQuiet as boolean}
      overflowMode={(v.overflowMode ?? 'truncate') as 'truncate'}
      selectionMode={(v.selectionMode ?? 'none') as 'none'}
      selectionStyle={(v.selectionStyle ?? 'checkbox') as 'checkbox'}
      sortDescriptor={v.sortable ? sort : undefined}
      onSortChange={setSort}
      styles={style({ width: 'full', height: 240 })}
      renderActionBar={
        v.actionBar
          ? () => (
              <ActionBar isEmphasized>
                <ActionButton>
                  <Delete />
                  <Text>Excluir</Text>
                </ActionButton>
              </ActionBar>
            )
          : undefined
      }
    >
      <TableHeader>
        <Column id="client" isRowHeader allowsSorting={v.sortable as boolean} allowsResizing={v.resizable as boolean}>
          Cliente
        </Column>
        <Column id="due" allowsSorting={v.sortable as boolean} allowsResizing={v.resizable as boolean}>
          Vencimento
        </Column>
        <Column id="total" align="end" allowsSorting={v.sortable as boolean}>
          Valor
        </Column>
      </TableHeader>
      <TableBody>
        {(v.sortable ? rows : invoices).map((r) => (
          <Row key={r.id} id={r.id}>
            <Cell>{r.client}</Cell>
            <Cell>{date(r.due)}</Cell>
            <Cell align="end">{money.format(r.total)}</Cell>
          </Row>
        ))}
      </TableBody>
    </TableView>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal'], ['spacious', 'Folgada']]),
    choice('selectionMode', 'Seleção', 'multiple', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiple', 'Várias']]),
    choice('selectionStyle', 'Marca da seleção', 'checkbox', [['checkbox', 'Caixa'], ['highlight', 'Destaque']]),
    choice('overflowMode', 'Texto longo', 'truncate', [['truncate', 'Cortar'], ['wrap', 'Quebrar']]),
    bool('isQuiet', 'Discreta'),
    bool('sortable', 'Ordenável', true, { prop: 'allowsSorting' }),
    bool('resizable', 'Colunas redimensionáveis', false, { prop: 'allowsResizing' }),
    bool('actionBar', 'Barra de ações', false, { prop: 'renderActionBar', hint: 'Aparece ao selecionar linhas.' }),
  ],
  Preview: ({ values }) => (
    <div className="sp-wide">
      <Demo key={String(values.selectionMode) + values.resizable} v={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          TableView compara <b>vários registros pelos mesmos atributos</b>. Aceita seleção, ordenação, colunas ajustáveis e linhas aninhadas.
        </>
      }
      sections={[
        {
          title: 'Alinhamento',
          good: {
            caption: 'Texto no começo, números no fim, para comparar as casas.',
            node: (
              <TableView aria-label="Valores alinhados" styles={style({ width: 'full', height: 180 })}>
                <TableHeader>
                  <Column id="n" isRowHeader>
                    Item
                  </Column>
                  <Column id="v" align="end">
                    Valor
                  </Column>
                </TableHeader>
                <TableBody>
                  <Row id="1">
                    <Cell>Papel</Cell>
                    <Cell align="end">R$ 9,50</Cell>
                  </Row>
                  <Row id="2">
                    <Cell>Impressora</Cell>
                    <Cell align="end">R$ 1.249,00</Cell>
                  </Row>
                </TableBody>
              </TableView>
            ),
          },
          bad: {
            caption: 'Números alinhados como texto não se comparam de relance.',
            node: (
              <TableView aria-label="Valores" styles={style({ width: 'full', height: 180 })}>
                <TableHeader>
                  <Column id="n" isRowHeader>
                    Item
                  </Column>
                  <Column id="v">Valor</Column>
                </TableHeader>
                <TableBody>
                  <Row id="1">
                    <Cell>Papel</Cell>
                    <Cell>R$ 9,50</Cell>
                  </Row>
                  <Row id="2">
                    <Cell>Impressora</Cell>
                    <Cell>R$ 1.249,00</Cell>
                  </Row>
                </TableBody>
              </TableView>
            ),
          },
        },
      ]}
      tips={[
        'Valor ausente é um traço (–), não uma célula vazia.',
        'Sem zebrado; use divisória de coluna só quando ajudar.',
        'Em colunas de números, use algarismos de largura fixa.',
        'Marque com isRowHeader a coluna que identifica a linha.',
        'O align="end" vai na coluna e também em cada célula.',
      ]}
    />
  ),
  code: (v) => {
    const sortable = v.sortable ? ' allowsSorting' : ''
    const resize = v.resizable ? ' allowsResizing' : ''
    const changed = v.sortable ? 'sortable' : 'resizable'
    return example({
      imports: [...(v.actionBar ? ['ActionBar', 'ActionButton'] : []), 'Cell', 'Column', 'Row', 'TableBody', 'TableHeader', 'TableView', ...(v.actionBar ? ['Text'] : [])],
      icons: v.actionBar ? ['Delete'] : [],
      extraImports: v.sortable ? [useStateImport, "import type { SortDescriptor } from '@react-spectrum/s2'"] : [],
      setup: v.sortable ? [line("const [sort, setSort] = useState<SortDescriptor>({ column: 'client', direction: 'ascending' })")] : [],
      body: jsx(
        'TableView',
        [
          line('aria-label="Faturas"'),
          str('density', v.density, 'regular'),
          str('selectionMode', v.selectionMode, 'none'),
          str('selectionStyle', v.selectionStyle, 'checkbox'),
          str('overflowMode', v.overflowMode, 'truncate'),
          flag('isQuiet', v.isQuiet),
          !!v.sortable && line('sortDescriptor={sort}', 'sortable'),
          !!v.sortable && line('onSortChange={setSort}', 'sortable'),
          !!v.actionBar && line('renderActionBar={() => (', 'actionBar'),
          !!v.actionBar && line('  <ActionBar isEmphasized>', 'actionBar'),
          !!v.actionBar && line('    <ActionButton><Delete /><Text>Excluir</Text></ActionButton>', 'actionBar'),
          !!v.actionBar && line('  </ActionBar>', 'actionBar'),
          !!v.actionBar && line(')}', 'actionBar'),
        ],
        [
          ...jsx('TableHeader', [], [
            line(`<Column id="client" isRowHeader${sortable}${resize}>Cliente</Column>`, changed),
            line(`<Column id="due"${sortable}${resize}>Vencimento</Column>`, changed),
            line(`<Column id="total" align="end"${sortable}>Valor</Column>`, changed),
          ]),
          ...jsx('TableBody', [], [
            line('<Row id="a"><Cell>Padaria Aurora</Cell><Cell>05/03/2026</Cell><Cell align="end">R$ 420,00</Cell></Row>'),
            line('<Row id="b"><Cell>Oficina Central</Cell><Cell>18/03/2026</Cell><Cell align="end">R$ 1.280,50</Cell></Row>'),
            line(v.sortable ? '{/* Ordene as linhas conforme sort.column e sort.direction. */}' : '{/* … */}'),
          ]),
        ],
      ),
    })
  },
  props: propTable<React.ComponentProps<typeof TableView>>()([
    { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Se dá para selecionar linhas.' },
    { name: 'selectionStyle', type: "'checkbox' | 'highlight'", default: "'checkbox'", description: 'Como marcar a seleção.' },
    { name: 'selectedKeys', type: 'Iterable<Key>', default: '—', description: 'Selecionadas (controlado).' },
    { name: 'onSelectionChange', type: '(keys) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'sortDescriptor', type: '{ column, direction }', default: '—', description: 'Ordenação atual.' },
    { name: 'onSortChange', type: '(sort) => void', default: '—', description: 'Chamado ao pedir outra ordem.' },
    { name: 'density', type: "'compact' | 'regular' | 'spacious'", default: "'regular'", description: 'Altura das linhas.' },
    { name: 'overflowMode', type: "'truncate' | 'wrap'", default: "'truncate'", description: 'Texto que não cabe.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem moldura.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Linhas desativadas.' },
    { name: 'loadingState', type: 'LoadingState', default: '—', description: 'Carregando, filtrando, carregando mais.' },
    { name: 'renderActionBar', type: '(keys) => ReactElement', default: '—', description: 'ActionBar para as selecionadas.' },
  ]),
}

export default doc
