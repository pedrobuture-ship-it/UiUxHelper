import { useState } from 'react'
import { EmptyState, EmptyStateBody, Label, MenuToggle } from '@patternfly/react-core'
import { EllipsisVIcon } from '@patternfly/react-icons'
import { ActionsColumn, ExpandableRowContent, Table, Tbody, Td, Th, Thead, Tr, type TableProps } from '@patternfly/react-table'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { importFrom, lines, state, useStateImport } from '../kit'
import { example as base } from '../../code'

const rows = [
  { name: 'pagamentos', env: 'Produção', replicas: 3, ok: true },
  { name: 'catalogo', env: 'Produção', replicas: 5, ok: true },
  { name: 'relatorios', env: 'Teste', replicas: 1, ok: false },
  { name: 'fila-de-email', env: 'Teste', replicas: 2, ok: true },
  { name: 'busca', env: 'Homologação', replicas: 2, ok: false },
]

const actions = [{ title: 'Reiniciar' }, { title: 'Ver registros' }, { isSeparator: true }, { title: 'Excluir', isDanger: true }]

function Demo({ values }: { values: Values }) {
  const list = rows.slice(0, Number(values.count ?? 3))
  const [sort, setSort] = useState<{ index: number; direction: 'asc' | 'desc' }>({ index: 0, direction: 'asc' })
  const [selected, setSelected] = useState<string[]>([])
  const [open, setOpen] = useState<string[]>([])
  const sorted = values.sortable
    ? [...list].sort((a, b) => {
        const x = sort.index === 0 ? a.name : a.replicas
        const y = sort.index === 0 ? b.name : b.replicas
        return (x > y ? 1 : x < y ? -1 : 0) * (sort.direction === 'asc' ? 1 : -1)
      })
    : list
  const sortProps = (columnIndex: number) =>
    values.sortable ? { sort: { sortBy: sort, onSort: (_: unknown, index: number, direction: 'asc' | 'desc') => setSort({ index, direction }), columnIndex } } : {}
  const columns = (values.slim ? 2 : 4) + Number(!!values.expandable) + Number(!!values.selectable) + Number(!!values.rowActions)
  return (
    <div className="ptf-full ptf-scroll">
      <Table
        aria-label="Serviços"
        variant={values.compact ? 'compact' : undefined}
        borders={values.borders as boolean}
        isStriped={values.isStriped as boolean}
        isExpandable={values.expandable as boolean}
        gridBreakPoint={values.grid ? 'grid-md' : ''}
      >
        <Thead>
          <Tr>
            {!!values.expandable && <Th screenReaderText="Abrir detalhes" />}
            {!!values.selectable && <Th select={{ onSelect: (_, all) => setSelected(all ? list.map((r) => r.name) : []), isSelected: selected.length === list.length }} aria-label="Selecionar tudo" />}
            <Th {...sortProps(0)}>Serviço</Th>
            {!values.slim && <Th>Ambiente</Th>}
            <Th {...sortProps(2)}>Réplicas</Th>
            {!values.slim && <Th>Estado</Th>}
            {!!values.rowActions && <Th screenReaderText="Ações" />}
          </Tr>
        </Thead>
        {sorted.map((r, i) => (
          <Tbody key={r.name} isExpanded={open.includes(r.name)}>
            <Tr isStriped={!!values.isStriped && !!values.expandable && i % 2 === 0}>
              {!!values.expandable && (
                <Td expand={{ rowIndex: i, isExpanded: open.includes(r.name), onToggle: () => setOpen(open.includes(r.name) ? open.filter((n) => n !== r.name) : [...open, r.name]) }} />
              )}
              {!!values.selectable && (
                <Td select={{ rowIndex: i, isSelected: selected.includes(r.name), onSelect: (_, on) => setSelected(on ? [...selected, r.name] : selected.filter((n) => n !== r.name)) }} />
              )}
              <Td dataLabel="Serviço">{r.name}</Td>
              {!values.slim && <Td dataLabel="Ambiente">{r.env}</Td>}
              <Td dataLabel="Réplicas">{r.replicas}</Td>
              {!values.slim && (
                <Td dataLabel="Estado">
                  <Label status={r.ok ? 'success' : 'danger'} variant="outline">
                    {r.ok ? 'Saudável' : 'Com falha'}
                  </Label>
                </Td>
              )}
              {!!values.rowActions && (
                <Td isActionCell>
                  <ActionsColumn
                    items={actions}
                    actionsToggle={({ onToggle, isOpen, isDisabled, toggleRef }) => (
                      <MenuToggle ref={toggleRef} variant="plain" aria-label={`Ações de ${r.name}`} isExpanded={isOpen} isDisabled={isDisabled} onClick={onToggle} icon={<EllipsisVIcon />} />
                    )}
                  />
                </Td>
              )}
            </Tr>
            {!!values.expandable && open.includes(r.name) && (
              <Tr isExpanded>
                <Td colSpan={columns}>
                  <ExpandableRowContent>Última implantação há duas horas, sem reinícios desde então.</ExpandableRowContent>
                </Td>
              </Tr>
            )}
          </Tbody>
        ))}
        {sorted.length === 0 && (
          <Tbody>
            <Tr>
              <Td colSpan={columns}>
                <EmptyState titleText="Nenhum serviço" headingLevel="h4">
                  <EmptyStateBody>Crie o primeiro para vê-lo aqui.</EmptyStateBody>
                </EmptyState>
              </Td>
            </Tr>
          </Tbody>
        )}
      </Table>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('count', 'Linhas', 3, [0, 5, 1]),
    bool('compact', 'Compacta', false, { prop: 'variant' }),
    bool('borders', 'Linhas divisórias', true, { prop: 'borders' }),
    bool('isStriped', 'Listrada', false, { prop: 'isStriped' }),
    bool('sortable', 'Ordenável', true, { prop: 'sort' }),
    bool('selectable', 'Selecionável', false, { prop: 'select' }),
    bool('expandable', 'Linhas que abrem', false, { prop: 'isExpandable' }),
    bool('rowActions', 'Menu por linha', true),
    bool('grid', 'Virar blocos quando estreita', false, { prop: 'gridBreakPoint' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.count)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Dados em <b>linhas e colunas</b> para comparar, ordenar e agir. Vem do pacote <code>@patternfly/react-table</code>.
        </>
      }
      sections={[
        {
          title: 'Ações da linha',
          good: { caption: 'No menu da última coluna.', node: <Demo values={{ count: 2, rowActions: true, compact: true, slim: true }} /> },
          bad: { caption: 'Sem dados não deixe só o cabeçalho: explique e diga o que fazer (aqui, o estado vazio).', node: <Demo values={{ count: 0, slim: true }} /> },
        },
      ]}
      tips={[
        'Toda linha segue o mesmo formato, com alinhamento de acordo com o tipo do dado.',
        'Se os itens não têm colunas comparáveis, considere a lista de dados (DataList).',
        'Em telas estreitas as linhas viram blocos, e o dataLabel nomeia cada valor.',
      ]}
    />
  ),
  code: (v) =>
    base({
      from: '@patternfly/react-table',
      imports: ['Table', 'Thead', 'Tbody', 'Tr', 'Th', 'Td', ...(v.rowActions ? ['ActionsColumn'] : []), ...(v.expandable ? ['ExpandableRowContent'] : [])],
      extraImports: [(!!v.selectable || !!v.expandable) && useStateImport, !!v.rowActions && importFrom('@patternfly/react-core', 'MenuToggle'), !!v.rowActions && importFrom('@patternfly/react-icons', 'EllipsisVIcon')],
      setup: [
        ...lines("const rows = [{ name: 'pagamentos', replicas: 3 }, { name: 'catalogo', replicas: 5 }]"),
        ...(v.selectable ? [state('selected', '[] as string[]')] : []),
        ...(v.expandable ? [state('open', "''")] : []),
      ],
      body: lines(
        ['<Table', 'count'],
        '  aria-label="Serviços"',
        !!v.compact && ['  variant="compact"', 'compact'],
        !v.borders && ['  borders={false}', 'borders'],
        !!v.isStriped && ['  isStriped', 'isStriped'],
        v.grid ? ['  gridBreakPoint="grid-md"', 'grid'] : ['  gridBreakPoint=""', 'grid'],
        !!v.expandable && ['  isExpandable', 'expandable'],
        '>',
        '  <Thead>',
        '    <Tr>',
        !!v.expandable && '      <Th screenReaderText="Abrir detalhes" />',
        !!v.selectable && ['      <Th aria-label="Selecionar" />', 'selectable'],
        v.sortable ? ["      <Th sort={{ columnIndex: 0, sortBy: { index: 0, direction: 'asc' }, onSort: () => {} }}>Serviço</Th>", 'sortable'] : '      <Th>Serviço</Th>',
        '      <Th>Réplicas</Th>',
        !!v.rowActions && '      <Th screenReaderText="Ações" />',
        '    </Tr>',
        '  </Thead>',
        '  {rows.map((row, i) => (',
        `    <Tbody key={row.name}${v.expandable ? ' isExpanded={open === row.name}' : ''}>`,
        '      <Tr>',
        !!v.expandable && ["        <Td expand={{ rowIndex: i, isExpanded: open === row.name, onToggle: () => setOpen(open === row.name ? '' : row.name) }} />", 'expandable'],
        !!v.selectable && ['        <Td select={{ rowIndex: i, isSelected: selected.includes(row.name), onSelect: (_, on) => setSelected(on ? [...selected, row.name] : selected.filter((n) => n !== row.name)) }} />', 'selectable'],
        '        <Td dataLabel="Serviço">{row.name}</Td>',
        '        <Td dataLabel="Réplicas">{row.replicas}</Td>',
        !!v.rowActions && ['        <Td isActionCell>', 'rowActions'],
        !!v.rowActions && ['          <ActionsColumn', 'rowActions'],
        !!v.rowActions && "            items={[{ title: 'Reiniciar' }, { isSeparator: true }, { title: 'Excluir', isDanger: true }]}",
        !!v.rowActions && '            actionsToggle={({ onToggle, isOpen, toggleRef }) => (',
        !!v.rowActions && '              <MenuToggle ref={toggleRef} variant="plain" aria-label={`Ações de ${row.name}`} isExpanded={isOpen} onClick={onToggle} icon={<EllipsisVIcon />} />',
        !!v.rowActions && '            )}',
        !!v.rowActions && '          />',
        !!v.rowActions && '        </Td>',
        '      </Tr>',
        !!v.expandable && ['      {open === row.name && (', 'expandable'],
        !!v.expandable && '        <Tr isExpanded>',
        !!v.expandable && '          <Td colSpan={5}>',
        !!v.expandable && '            <ExpandableRowContent>Detalhes de {row.name}.</ExpandableRowContent>',
        !!v.expandable && '          </Td>',
        !!v.expandable && '        </Tr>',
        !!v.expandable && '      )}',
        '    </Tbody>',
        '  ))}',
        '</Table>',
      ),
    }),
  props: propTable<TableProps>()([
    { name: 'variant', type: "'compact'", default: '—', description: 'Linhas mais baixas.' },
    { name: 'borders', type: 'boolean', default: 'true', description: 'Linhas entre as linhas.' },
    { name: 'isStriped', type: 'boolean', default: 'false', description: 'Fundo alternado.' },
    { name: 'isExpandable', type: 'boolean', default: 'false', description: 'Há linhas que abrem.' },
    { name: 'isStickyHeader', type: 'boolean', default: 'false', description: 'Cabeçalho fixo na rolagem.' },
    { name: 'isTreeTable', type: 'boolean', default: 'false', description: 'Linhas em hierarquia.' },
    { name: 'gridBreakPoint', type: "'' | 'grid-md' | 'grid-lg' …", default: "'grid-md'", description: 'Largura em que vira blocos.' },
  ]),
}

export default doc
