import { useState } from 'react'
import { Button, Checkbox, Label, LabelGroup, Pagination, SearchInput, Toolbar, ToolbarContent, ToolbarGroup, ToolbarItem, type PaginationTitles, type ToolbarProps } from '@patternfly/react-core'
import { CogIcon, SyncAltIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

export const paginationTitles: PaginationTitles = {
  items: 'itens',
  page: 'página',
  pages: 'páginas',
  itemsPerPage: 'Itens por página',
  perPageSuffix: 'por página',
  toFirstPageAriaLabel: 'Ir para a primeira página',
  toPreviousPageAriaLabel: 'Ir para a página anterior',
  toNextPageAriaLabel: 'Ir para a próxima página',
  toLastPageAriaLabel: 'Ir para a última página',
  optionsToggleAriaLabel: 'Itens por página',
  currPageAriaLabel: 'Página atual',
  paginationAriaLabel: 'Paginação',
  ofWord: 'de',
}

function Demo({ values }: { values: Values }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState(['Ativo', 'Produção'])
  return (
    <Toolbar colorVariant={values.colorVariant as ToolbarProps['colorVariant']} hasNoPadding={values.hasNoPadding as boolean}>
      <ToolbarContent>
        {!!values.bulk && (
          <ToolbarItem>
            <Checkbox id="pf-tb-all" aria-label="Selecionar tudo" />
          </ToolbarItem>
        )}
        <ToolbarItem>
          <SearchInput aria-label="Buscar por nome" placeholder="Buscar por nome" value={search} onChange={(_, v) => setSearch(v)} onClear={() => setSearch('')} />
        </ToolbarItem>
        {!!values.icons && (
          <ToolbarGroup variant="action-group-plain">
            <ToolbarItem><Button variant="plain" aria-label="Atualizar" icon={<SyncAltIcon />} /></ToolbarItem>
            <ToolbarItem><Button variant="plain" aria-label="Configurar colunas" icon={<CogIcon />} /></ToolbarItem>
          </ToolbarGroup>
        )}
        {!!values.separator && <ToolbarItem variant="separator" />}
        <ToolbarGroup variant="action-group">
          <ToolbarItem><Button>Criar</Button></ToolbarItem>
          <ToolbarItem><Button variant="secondary">Importar</Button></ToolbarItem>
        </ToolbarGroup>
        {!!values.pagination && (
          <ToolbarItem variant="pagination" align={{ default: 'alignEnd' }}>
            <Pagination itemCount={37} perPage={10} page={page} onSetPage={(_, p) => setPage(p)} isCompact titles={paginationTitles} />
          </ToolbarItem>
        )}
      </ToolbarContent>
      {!!values.filters && filters.length > 0 && (
        <ToolbarContent>
          <ToolbarItem>
            <LabelGroup categoryName="Situação">
              {filters.map((f) => (
                <Label key={f} variant="outline" onClose={() => setFilters(filters.filter((x) => x !== f))} closeBtnAriaLabel={`Remover ${f}`}>
                  {f}
                </Label>
              ))}
            </LabelGroup>
          </ToolbarItem>
          <ToolbarItem>
            <Button variant="link" isInline onClick={() => setFilters([])}>Limpar filtros</Button>
          </ToolbarItem>
        </ToolbarContent>
      )}
    </Toolbar>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('bulk', 'Seleção em massa', true, { prop: 'ToolbarItem', hint: 'Sempre o primeiro item.' }),
    bool('icons', 'Grupo de ícones', true, { prop: 'ToolbarGroup variant' }),
    bool('separator', 'Divisor', false, { prop: 'ToolbarItem variant' }),
    bool('pagination', 'Paginação', true, { prop: 'Pagination', hint: 'Sempre o último item.' }),
    bool('filters', 'Filtros aplicados', false, { prop: false }),
    choice('colorVariant', 'Fundo', 'default', [['default', 'Padrão'], ['no-background', 'Nenhum'], ['secondary', 'Secundário']]),
    bool('hasNoPadding', 'Sem respiro', false),
  ],
  Preview: ({ values }) => (
    <div className="ptf-full">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Toolbar reúne o que <b>mexe num conjunto de dados</b>: seleção, filtros, ações e paginação, perto do conteúdo
          que controlam.
        </>
      }
      sections={[
        {
          title: 'Ações visíveis',
          good: { caption: 'No máximo duas à mostra; o resto num menu.', node: <div className="row"><Button size="sm">Criar</Button><Button size="sm" variant="secondary">Importar</Button></div> },
          bad: { caption: 'Cinco botões competem entre si e não cabem.', node: <div className="row">{['Criar', 'Importar', 'Exportar', 'Arquivar', 'Excluir'].map((l) => <Button key={l} size="sm">{l}</Button>)}</div> },
        },
      ]}
      tips={[
        'Ordem: seleção em massa, filtros, ícones, botões e, por último, paginação (ou a contagem de itens).',
        'No celular, filtros vão para um grupo que abre e fecha (ToolbarToggleGroup) e as ações para um Overflow menu.',
        'Em telas com cartões, a barra fica no cabeçalho da página; em listas, logo acima dos dados.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', ...(v.bulk ? ['Checkbox'] : []), ...(v.pagination ? ['Pagination'] : []), 'SearchInput', 'Toolbar', 'ToolbarContent', 'ToolbarGroup', 'ToolbarItem'],
      extraImports: [icons(!!v.icons && 'SyncAltIcon')],
      body: jsx(
        'Toolbar',
        [str('colorVariant', v.colorVariant, 'default'), flag('hasNoPadding', v.hasNoPadding)],
        [
          line('<ToolbarContent>'),
          ...(v.bulk ? [line('  <ToolbarItem><Checkbox id="todos" aria-label="Selecionar tudo" /></ToolbarItem>', 'bulk')] : []),
          line('  <ToolbarItem><SearchInput aria-label="Buscar por nome" /></ToolbarItem>'),
          ...(v.icons
            ? [
                line('  <ToolbarGroup variant="action-group-plain">', 'icons'),
                line('    <ToolbarItem><Button variant="plain" aria-label="Atualizar" icon={<SyncAltIcon />} /></ToolbarItem>', 'icons'),
                line('  </ToolbarGroup>', 'icons'),
              ]
            : []),
          ...(v.separator ? [line('  <ToolbarItem variant="separator" />', 'separator')] : []),
          line('  <ToolbarGroup variant="action-group">'),
          line('    <ToolbarItem><Button>Criar</Button></ToolbarItem>'),
          line('  </ToolbarGroup>'),
          ...(v.pagination ? [line("  <ToolbarItem variant=\"pagination\" align={{ default: 'alignEnd' }}>", 'pagination'), line('    <Pagination itemCount={37} perPage={10} page={1} isCompact />', 'pagination'), line('  </ToolbarItem>', 'pagination')] : []),
          line('</ToolbarContent>'),
          ...(v.filters ? [line('<ToolbarContent>{/* LabelGroup com os filtros aplicados */}</ToolbarContent>', 'filters')] : []),
        ],
      ),
    }),
  props: propTable<ToolbarProps>()([
    { name: 'colorVariant', type: "'default' | 'no-background' | 'primary' | 'secondary'", default: "'default'", description: 'Fundo.' },
    { name: 'hasNoPadding', type: 'boolean', default: '—', description: 'Tira o respiro.' },
    { name: 'inset', type: 'objeto por ponto de corte', default: '—', description: 'Recuo lateral.' },
    { name: 'isSticky', type: 'boolean', default: '—', description: 'Fica presa no topo ao rolar.' },
    { name: 'isFullHeight', type: 'boolean', default: '—', description: 'Ocupa a altura toda.' },
    { name: 'clearAllFilters', type: '() => void', default: '—', description: 'Ação do botão de limpar quando se usa ToolbarFilter.' },
    { name: 'clearFiltersButtonText', type: 'string', default: "'Clear filters'", description: 'Texto do botão de limpar.' },
    { name: 'collapseListedFiltersBreakpoint', type: "'all' | 'md' | 'lg' | 'xl' | '2xl'", default: "'lg'", description: 'Quando os filtros aplicados se recolhem.' },
  ]),
}

export default doc
