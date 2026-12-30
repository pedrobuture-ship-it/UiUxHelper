import { useCollection } from '@cloudscape-design/collection-hooks'
import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import CollectionPreferences, { type CollectionPreferencesProps } from '@cloudscape-design/components/collection-preferences'
import Header from '@cloudscape-design/components/header'
import Pagination from '@cloudscape-design/components/pagination'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import Table, { type TableProps } from '@cloudscape-design/components/table'
import TextFilter from '@cloudscape-design/components/text-filter'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useModalRootLoader } from '../context'
import { instances, type Instance } from '../data'
import { example, on, useStateImport } from '../kit'

const states = { ligada: 'success', parada: 'stopped', erro: 'error' } as const

const columns: TableProps.ColumnDefinition<Instance>[] = [
  { id: 'name', header: 'Nome', cell: (i) => i.name, sortingField: 'name', isRowHeader: true },
  { id: 'state', header: 'Estado', cell: (i) => <StatusIndicator type={states[i.state]}>{i.state}</StatusIndicator>, sortingField: 'state' },
  { id: 'type', header: 'Tipo', cell: (i) => i.type, sortingField: 'type' },
  { id: 'cpu', header: 'CPU', cell: (i) => `${i.cpu}%`, sortingField: 'cpu' },
]

function Demo({ values }: { values: Values }) {
  const [preferences, setPreferences] = useState<CollectionPreferencesProps.Preferences>({ pageSize: 4 })
  const modal = useModalRootLoader()
  const { items, actions, collectionProps, filterProps, paginationProps, filteredItemsCount } = useCollection(values.empty ? [] : instances, {
    filtering: {
      noMatch: (
        <Box textAlign="center">
          Nenhum resultado. <Button onClick={() => actions.setFiltering('')}>Limpar filtro</Button>
        </Box>
      ),
      empty: (
        <Box textAlign="center">
          <Box variant="p">Nenhuma instância.</Box>
          <Button>Criar instância</Button>
        </Box>
      ),
    },
    pagination: values.pagination ? { pageSize: preferences.pageSize } : undefined,
    sorting: {},
    selection: {},
  })

  return (
    <div className="cs-wide">
      <Table
        {...collectionProps}
        variant={values.variant as TableProps['variant']}
        selectionType={values.selectionType === 'none' ? undefined : (values.selectionType as TableProps['selectionType'])}
        columnDefinitions={values.sorting ? columns : columns.map((c) => ({ ...c, sortingField: undefined }))}
        items={items}
        trackBy="id"
        header={
          values.header ? (
            <Header counter={`(${values.empty ? 0 : instances.length})`} actions={<Button variant="primary">Criar instância</Button>}>
              Instâncias
            </Header>
          ) : undefined
        }
        filter={values.filtering ? <TextFilter {...filterProps} filteringPlaceholder="Buscar instâncias" filteringAriaLabel="Buscar instâncias" countText={`${filteredItemsCount ?? 0} encontradas`} /> : undefined}
        pagination={values.pagination ? <Pagination {...paginationProps} /> : undefined}
        preferences={
          values.preferences ? (
            <CollectionPreferences
              {...modal}
              preferences={preferences}
              onConfirm={({ detail }) => setPreferences(detail)}
              pageSizePreference={{ title: 'Itens por página', options: [{ value: 2, label: '2 instâncias' }, { value: 4, label: '4 instâncias' }, { value: 6, label: '6 instâncias' }] }}
              wrapLinesPreference={{}}
            />
          ) : undefined
        }
        wrapLines={preferences.wrapLines}
        stripedRows={values.stripedRows as boolean}
        contentDensity={values.compact ? 'compact' : 'comfortable'}
        resizableColumns={values.resizableColumns as boolean}
        loading={values.loading as boolean}
        loadingText="Carregando instâncias"
        ariaLabels={{
          tableLabel: 'Instâncias',
          selectionGroupLabel: 'Seleção de instâncias',
          allItemsSelectionLabel: () => 'Selecionar todas',
          itemSelectionLabel: (_, item) => `Selecionar ${item.name}`,
        }}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('variant', 'Variante', 'container', [['container', 'Contêiner'], ['embedded', 'Embutida'], ['borderless', 'Sem borda'], ['stacked', 'Empilhada'], ['full-page', 'Página inteira']]),
    choice('selectionType', 'Seleção', 'multi', [
      ['none', 'Nenhuma', 'Só leitura.'],
      ['single', 'Um item', 'Botões de opção.'],
      ['multi', 'Vários', 'Caixas de seleção.'],
    ]),
    bool('header', 'Cabeçalho', true, { prop: 'header' }),
    bool('sorting', 'Ordenação', true, { prop: 'columnDefinitions' }),
    bool('filtering', 'Busca', true, { prop: 'filter' }),
    bool('pagination', 'Paginação', true, { prop: 'pagination' }),
    bool('preferences', 'Preferências', false, { prop: 'preferences' }),
    bool('stripedRows', 'Linhas alternadas'),
    bool('compact', 'Densidade compacta', false, { prop: 'contentDensity' }),
    bool('resizableColumns', 'Colunas redimensionáveis'),
    bool('loading', 'Carregando'),
    bool('empty', 'Sem itens', false, { prop: 'empty' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.empty}-${values.pagination}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra muitos itens com os <b>mesmos atributos</b>, para comparar, ordenar, filtrar e agir sobre eles. Para poucos
          itens com conteúdo variado, veja Cards.
        </>
      }
      sections={[
        {
          title: 'Estado vazio',
          good: { caption: 'Diz que não há itens e oferece o próximo passo.', node: <Demo values={{ variant: 'container', selectionType: 'none', header: true, empty: true }} /> },
          bad: { caption: 'Sem título, não se sabe o que a tabela lista.', node: <Demo values={{ variant: 'container', selectionType: 'none', sorting: true }} /> },
        },
      ]}
      tips={['Cabeçalho fixo ajuda em páginas com mais de 30 linhas.', 'Guarde as preferências da pessoa e use-as na próxima visita.']}
    />
  ),
  code: (v) => {
    const selection = v.selectionType !== 'none'
    return example({
      imports: ['Table', ...(v.header ? ['Header'] : []), ...(v.filtering ? ['TextFilter'] : []), ...(v.pagination ? ['Pagination'] : []), ...(v.preferences ? ['CollectionPreferences'] : [])],
      extraImports: ["import { useCollection } from '@cloudscape-design/collection-hooks'", !!v.preferences && useStateImport],
      setup: [
        "const data = [{ id: 'i-001', name: 'web-01', cpu: 42 }]",
        !!v.preferences && 'const [preferences, setPreferences] = useState<{ pageSize?: number }>({ pageSize: 10 })',
        line('const { items, collectionProps, filterProps, paginationProps } = useCollection(data, {'),
        on('filtering', v.filtering, '  filtering: {},'),
        on('pagination', v.pagination, v.preferences ? '  pagination: { pageSize: preferences.pageSize },' : '  pagination: { pageSize: 10 },'),
        on('sorting', v.sorting, '  sorting: {},'),
        selection && line('  selection: {},', 'selectionType'),
        '})',
      ],
      body: [
        '<Table',
        '  {...collectionProps}',
        on('variant', v.variant !== 'container', `  variant="${v.variant}"`),
        selection && line(`  selectionType="${v.selectionType}"`, 'selectionType'),
        '  items={items}',
        '  trackBy="id"',
        '  columnDefinitions={[',
        line(`    { id: 'name', header: 'Nome', cell: (i) => i.name${v.sorting ? ", sortingField: 'name'" : ''}, isRowHeader: true },`, v.sorting ? 'sorting' : undefined),
        line(`    { id: 'cpu', header: 'CPU', cell: (i) => i.cpu${v.sorting ? ", sortingField: 'cpu'" : ''} },`, v.sorting ? 'sorting' : undefined),
        '  ]}',
        on('header', v.header, '  header={<Header>Instâncias</Header>}'),
        on('filtering', v.filtering, '  filter={<TextFilter {...filterProps} filteringPlaceholder="Buscar" filteringAriaLabel="Buscar" />}'),
        on('pagination', v.pagination, '  pagination={<Pagination {...paginationProps} />}'),
        on('preferences', v.preferences, '  preferences={'),
        on('preferences', v.preferences, '    <CollectionPreferences'),
        on('preferences', v.preferences, '      preferences={preferences}'),
        on('preferences', v.preferences, '      onConfirm={({ detail }) => setPreferences(detail)}'),
        on('preferences', v.preferences, "      pageSizePreference={{ title: 'Itens por página', options: [{ value: 10, label: '10' }, { value: 30, label: '30' }] }}"),
        on('preferences', v.preferences, '    />'),
        on('preferences', v.preferences, '  }'),
        on('stripedRows', v.stripedRows, '  stripedRows'),
        on('compact', v.compact, '  contentDensity="compact"'),
        on('resizableColumns', v.resizableColumns, '  resizableColumns'),
        on('loading', v.loading, '  loading'),
        on('loading', v.loading, '  loadingText="Carregando"'),
        on('empty', v.empty, '  empty="Nenhuma instância."'),
        '/>',
      ],
    })
  },
  props: propTable<TableProps<Instance>>()([
    { name: 'columnDefinitions', type: 'ReadonlyArray<{ id; header; cell; sortingField; width; isRowHeader; editConfig }>', default: '—', description: 'As colunas.' },
    { name: 'items', type: 'ReadonlyArray<T>', default: '[]', description: 'As linhas.' },
    { name: 'trackBy', type: 'string | (item) => string', default: '—', description: 'Identificador de cada item.' },
    { name: 'selectionType', type: "'single' | 'multi'", default: '—', description: 'Seleção de linhas.' },
    { name: 'variant', type: "'container' | 'embedded' | 'borderless' | 'stacked' | 'full-page'", default: "'container'", description: 'Aparência.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Cabeçalho.' },
    { name: 'filter', type: 'ReactNode', default: '—', description: 'Busca ou filtro.' },
    { name: 'pagination', type: 'ReactNode', default: '—', description: 'Paginação.' },
    { name: 'preferences', type: 'ReactNode', default: '—', description: 'Preferências de exibição.' },
    { name: 'empty', type: 'ReactNode', default: '—', description: 'Sem itens.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Carregando.' },
    { name: 'stickyHeader', type: 'boolean', default: '—', description: 'Cabeçalho fixo.' },
    { name: 'stripedRows', type: 'boolean', default: '—', description: 'Linhas alternadas.' },
    { name: 'wrapLines', type: 'boolean', default: '—', description: 'Quebra o texto das células.' },
    { name: 'contentDensity', type: "'comfortable' | 'compact'", default: "'comfortable'", description: 'Densidade.' },
    { name: 'resizableColumns', type: 'boolean', default: '—', description: 'Arrastar para mudar a largura.' },
    { name: 'expandableRows', type: '{ getItemChildren; isItemExpandable; … }', default: '—', description: 'Linhas com filhas.' },
  ]),
}

export default doc
