import { useState } from 'react'
import { Divider, Menu, MenuContent, MenuGroup, MenuItem, MenuItemAction, MenuList, MenuSearch, MenuSearchInput, SearchInput, type MenuProps } from '@patternfly/react-core'
import { CopyIcon, PencilAltIcon, TrashIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = [
  { id: 'edit', name: 'Editar', icon: <PencilAltIcon />, text: 'Muda nome e rótulos.' },
  { id: 'copy', name: 'Duplicar', icon: <CopyIcon />, text: 'Cria uma cópia.' },
  { id: 'archive', name: 'Arquivar', icon: <CopyIcon />, text: 'Tira da lista principal.' },
]

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<string | number>('edit')
  const [filter, setFilter] = useState('')
  const [favorite, setFavorite] = useState(false)
  const shown = items.filter((i) => i.name.toLowerCase().includes(filter.toLowerCase()))
  const list = (
    <MenuList>
      {shown.map((i) => (
        <MenuItem
          key={i.id}
          itemId={i.id}
          icon={values.icons ? i.icon : undefined}
          description={values.description ? i.text : undefined}
          actions={values.actions ? <MenuItemAction actionId="fav" icon={<span aria-hidden="true">{favorite ? '★' : '☆'}</span>} aria-label={`Favoritar ${i.name}`} onClick={() => setFavorite(!favorite)} /> : undefined}
        >
          {i.name}
        </MenuItem>
      ))}
      {!shown.length && <MenuItem isAriaDisabled>Nenhum resultado</MenuItem>}
    </MenuList>
  )
  return (
    <Menu className="ptf-field" selected={values.select ? selected : undefined} onSelect={(_, id) => setSelected(id as string)} isPlain={values.isPlain as boolean}>
      {!!values.search && (
        <>
          <MenuSearch>
            <MenuSearchInput>
              <SearchInput aria-label="Filtrar ações" placeholder="Filtrar" value={filter} onChange={(_, v) => setFilter(v)} onClear={() => setFilter('')} />
            </MenuSearchInput>
          </MenuSearch>
          <Divider />
        </>
      )}
      <MenuContent>{values.grouped ? <MenuGroup label="Projeto">{list}</MenuGroup> : list}</MenuContent>
    </Menu>
  )
}

const off = { select: false, icons: false, description: false, grouped: false, search: false, actions: false, isPlain: false }

const doc: ComponentDoc = {
  controls: [
    bool('select', 'Seleção marcada', false, { prop: 'selected', hint: 'Menu de opções: o item escolhido ganha um sinal de marcado.' }),
    bool('icons', 'Ícones', false, { prop: 'icon', hint: 'Só quando forem reconhecíveis; nunca como enfeite.' }),
    bool('description', 'Descrições', false, { hint: 'Até duas linhas, quando o rótulo não basta.' }),
    bool('grouped', 'Grupo com título', false, { prop: 'MenuGroup' }),
    bool('search', 'Busca', false, { prop: 'MenuSearch', hint: 'Para listas longas.' }),
    bool('actions', 'Ação no item', false, { prop: 'actions', hint: 'Como favoritar.' }),
    bool('isPlain', 'Sem sombra', false),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Menu é a <b>lista em si</b>, base de Dropdown, Select e Menu toggle. Use direto quando precisar de submenu,
          busca, navegação em níveis ou favoritos.
        </>
      }
      sections={[
        {
          title: 'Itens destrutivos',
          good: { caption: 'Separados por linha, em vermelho e com confirmação depois.', node: <Menu isPlain><MenuContent><MenuList><MenuItem>Editar</MenuItem><Divider component="li" /><MenuItem isDanger icon={<TrashIcon />}>Excluir</MenuItem></MenuList></MenuContent></Menu> },
          bad: { caption: 'Misturado aos outros, fácil de clicar por engano.', node: <Menu isPlain><MenuContent><MenuList><MenuItem>Editar</MenuItem><MenuItem>Excluir</MenuItem><MenuItem>Duplicar</MenuItem></MenuList></MenuContent></Menu> },
        },
        {
          title: 'Modelo de opções',
          good: { caption: 'Menu de opções mostra o resultado esperado.', node: <Demo values={{ ...off, select: true }} /> },
          bad: { caption: 'Ações e opções misturadas: não se sabe o que o clique faz.', node: <Menu isPlain><MenuContent><MenuList><MenuItem>Ordem alfabética</MenuItem><MenuItem>Excluir lista</MenuItem></MenuList></MenuContent></Menu> },
        },
      ]}
      tips={['Submenu (flyout): o PatternFly admite um nível só.', 'Mais de dois níveis de dados: navegação em níveis (drilldown) com breadcrumbs, ou Tree view.', 'Ação que o produto nunca permite: esconda o item em vez de desativar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Menu', 'MenuContent', ...(v.grouped ? ['MenuGroup'] : []), 'MenuItem', ...(v.actions ? ['MenuItemAction'] : []), 'MenuList', ...(v.search ? ['MenuSearch', 'MenuSearchInput', 'SearchInput'] : [])],
      body: jsx(
        'Menu',
        [!!v.select && { key: 'select', text: 'selected="edit"' }, flag('isPlain', v.isPlain)],
        [
          ...(v.search
            ? [line('<MenuSearch>', 'search'), line('  <MenuSearchInput><SearchInput aria-label="Filtrar ações" /></MenuSearchInput>', 'search'), line('</MenuSearch>', 'search')]
            : []),
          line('<MenuContent>'),
          ...(v.grouped ? [line('  <MenuGroup label="Projeto">', 'grouped')] : []),
          line('  <MenuList>'),
          line(`    <MenuItem itemId="edit"${v.icons ? ' icon={<PencilAltIcon />}' : ''}>`, 'icons'),
          line('      Editar'),
          line('    </MenuItem>'),
          ...(v.description ? [line('    <MenuItem itemId="copy" description="Cria uma cópia.">Duplicar</MenuItem>', 'description')] : [line('    <MenuItem itemId="copy">Duplicar</MenuItem>')]),
          ...(v.actions ? [line('    <MenuItem itemId="pin" actions={<MenuItemAction actionId="fav" icon="☆" aria-label="Favoritar" />}>Fixar</MenuItem>', 'actions')] : []),
          line('  </MenuList>'),
          ...(v.grouped ? [line('  </MenuGroup>', 'grouped')] : []),
          line('</MenuContent>'),
        ],
      ),
      extraImports: [!!v.icons && line("import { PencilAltIcon } from '@patternfly/react-icons'", 'icons')],
    }),
  props: propTable<MenuProps>()([
    { name: 'selected', type: 'any | any[]', default: '—', description: 'Itens marcados.' },
    { name: 'onSelect', type: '(event, itemId) => void', default: '—', description: 'Item clicado.' },
    { name: 'onActionClick', type: '(event, itemId, actionId) => void', default: '—', description: 'Ação de um item clicada.' },
    { name: 'isPlain', type: 'boolean', default: '—', description: 'Sem sombra.' },
    { name: 'isScrollable', type: 'boolean', default: '—', description: 'Altura limitada com rolagem.' },
    { name: 'containsFlyout', type: 'boolean', default: '—', description: 'Há submenus laterais.' },
    { name: 'containsDrilldown', type: 'boolean', default: '—', description: 'Navegação em níveis dentro do próprio menu.' },
    { name: 'role', type: 'string', default: "'menu'", description: "Papel de acessibilidade; 'listbox' para opções." },
  ]),
}

export default doc
