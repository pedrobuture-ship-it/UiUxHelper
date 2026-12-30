import { ArrowLeftRegular, ArrowRightRegular, BookOpenRegular, CodeRegular, ColorRegular, DismissRegular, NavigationRegular, RocketRegular, SearchRegular } from '@fluentui/react-icons'
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { useContextMenu, type MenuEntry } from '../desktop/ContextMenu'
import { ComponentIcon, FolderIcon, ROOT } from '../desktop/icons'
import { useMenus } from '../desktop/menus'
import { iconSizes, setPrefs, usePrefs } from '../desktop/prefs'
import { search } from '../desktop/search'
import { systems } from '../systems/registry'
import { groups, type ComponentEntry, type DesignSystem, type DocLink } from '../systems/types'
import { windowId, type Dispatch, type Target, type Win } from '../wm/useWindows'

const docIcons: Record<DocLink['kind'], typeof BookOpenRegular> = {
  components: BookOpenRegular,
  foundations: ColorRegular,
  start: RocketRegular,
  repo: CodeRegular,
}

const sizeNames = { small: 'Pequenos', medium: 'Médios', large: 'Grandes' }
const limit = 200

interface Entry {
  key: string
  name: string
  /** Aparece na dica do canto, entre parênteses. */
  kind: string
  detail: string
  icon: ReactNode
  href?: string
  run?: () => void
  onContextMenu?: (e: MouseEvent) => void
}

interface Props {
  win: Win
  active: boolean
  dispatch: Dispatch
  onOpen: (target: Target) => void
}

export function Explorer({ win, active, dispatch, onOpen }: Props) {
  const { target, id } = win
  const system = target.kind === 'folder' ? systems.find((s) => s.id === target.systemId) : undefined
  const here = windowId(target)
  const { iconSize, view, sort, favorites } = usePrefs()
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [everywhere, setEverywhere] = useState(false)
  const [hovered, setHovered] = useState<Entry>()
  const input = useRef<HTMLInputElement>(null)
  const menu = useContextMenu()
  const menus = useMenus()

  // Outro lugar, busca nova.
  useEffect(() => {
    setQuery('')
    setSearching(false)
    setHovered(undefined)
  }, [here])

  const startSearch = () => {
    setSearching(true)
    requestAnimationFrame(() => input.current?.focus())
  }

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'f') return
      e.preventDefault()
      startSearch()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  const go = (to: Target) => dispatch({ type: 'navigate', id, target: to })

  const folder = (s: DesignSystem): Entry => ({
    key: s.id,
    name: s.name,
    kind: 'pasta',
    detail: s.vendor,
    icon: <FolderIcon system={s} />,
    run: () => go({ kind: 'folder', systemId: s.id }),
    onContextMenu: (e) => menu(e, menus.folder(s)),
  })
  const item = (s: DesignSystem, c: ComponentEntry): Entry => ({
    key: `${s.id}/${c.id}`,
    name: c.name,
    kind: s.name,
    detail: c.description,
    icon: <ComponentIcon glyph={c.icon} />,
    run: () => onOpen({ kind: 'component', systemId: s.id, componentId: c.id }),
    onContextMenu: (e) => menu(e, menus.component(s, c, target)),
  })
  const link = (doc: DocLink): Entry => ({
    key: doc.url,
    name: `${doc.name} ↗`,
    kind: 'documentação oficial',
    detail: doc.url,
    icon: <ComponentIcon glyph={docIcons[doc.kind]} />,
    href: doc.url,
  })

  const all = system
    ? [...system.components.map((c) => item(system, c)), ...(system.docs ?? []).map(link)]
    : systems.map(folder)

  let sections: { title?: string; entries: Entry[] }[]
  const found = query.trim()
    ? search(query, favorites)
        .filter((r) => !system || everywhere || (r.system === system && r.component))
        .map((r) => (r.component ? item(r.system, r.component) : folder(r.system)))
    : undefined

  // Resultados de várias empresas: cada um diz de qual é.
  const mixed = !!found && (!system || everywhere)

  if (found) {
    const count = found.length > limit ? `${limit} de ${found.length} resultados` : `${found.length} ${found.length === 1 ? 'resultado' : 'resultados'}`
    sections = [{ title: count, entries: found.slice(0, limit) }]
  } else if (sort === 'name') {
    sections = [{ entries: [...all].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')) }]
  } else if (system) {
    sections = [
      ...system.categories.map((category) => ({ title: category, entries: system.components.filter((c) => c.category === category).map((c) => item(system, c)) })),
      { title: 'Documentação oficial', entries: (system.docs ?? []).map(link) },
    ]
  } else {
    sections = groups.map((group) => ({ title: group, entries: systems.filter((s) => s.group === group).map(folder) }))
  }
  sections = sections.filter((s) => s.entries.length || found)

  const options = (): MenuEntry[] => [
    {
      label: 'Tamanho dos ícones',
      items: iconSizes.map((size) => ({ label: sizeNames[size], checked: iconSize === size, run: () => setPrefs({ iconSize: size }) })),
    },
    {
      label: 'Exibir como',
      items: (['grid', 'list'] as const).map((v) => ({ label: v === 'grid' ? 'Grade' : 'Lista', checked: view === v, run: () => setPrefs({ view: v }) })),
    },
    {
      label: 'Ordenar',
      items: (['category', 'name'] as const).map((v) => ({ label: v === 'category' ? 'Por categoria' : 'Por nome', checked: sort === v, run: () => setPrefs({ sort: v }) })),
    },
    'separator',
    ...(system ? menus.explorer(system) : []),
  ]

  const place = (to: Target, icon: ReactNode, name: string) => (
    <li key={windowId(to)}>
      <button aria-current={windowId(to) === here ? 'page' : undefined} onClick={() => go(to)}>
        {icon}
        <span>{name}</span>
      </button>
    </li>
  )
  const systemPlace = (s: DesignSystem) => place({ kind: 'folder', systemId: s.id }, <FolderIcon system={s} />, s.name)
  const starred = systems.filter((s) => favorites.includes(s.id))

  return (
    <div className="explorer" onContextMenu={(e) => menu(e, options())}>
      <div className="toolbar">
        <button aria-label="Voltar" title="Voltar" disabled={!win.back.length} onClick={() => dispatch({ type: 'back', id })}>
          <ArrowLeftRegular />
        </button>
        <button aria-label="Avançar" title="Avançar" disabled={!win.forward.length} onClick={() => dispatch({ type: 'forward', id })}>
          <ArrowRightRegular />
        </button>
        <nav className="path" aria-label="Caminho">
          {system ? (
            <>
              <button onClick={() => go({ kind: 'home' })}>Componentes</button>
              <i>›</i>
              <span>{system.vendor}</span>
              <i>›</i>
              <b>{system.name}</b>
            </>
          ) : (
            <b>Componentes</b>
          )}
        </nav>
        <button aria-label="Pesquisar" title="Pesquisar (Ctrl F)" aria-pressed={searching} onClick={() => (searching ? (setSearching(false), setQuery('')) : startSearch())}>
          <SearchRegular />
        </button>
        <button
          aria-label="Opções de exibição"
          aria-haspopup="menu"
          title="Opções de exibição"
          onClick={(e) => {
            const at = e.currentTarget.getBoundingClientRect()
            menu(e, options(), { x: at.right - 200, y: at.bottom + 2 })
          }}
        >
          <NavigationRegular />
        </button>
      </div>

      {searching && (
        <div className="searchbar">
          <input
            ref={input}
            type="search"
            aria-label="Pesquisar nesta pasta"
            placeholder={system && !everywhere ? `Pesquisar em ${system.name}: botão, tabela…` : 'Pesquisar em todas as pastas…'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Escape') return
              e.preventDefault()
              setSearching(false)
              setQuery('')
            }}
          />
          {system && (
            <label>
              <input type="checkbox" checked={everywhere} onChange={(e) => setEverywhere(e.target.checked)} /> Em todas as pastas
            </label>
          )}
          <button aria-label="Fechar pesquisa" onClick={() => (setSearching(false), setQuery(''))}>
            <DismissRegular />
          </button>
        </div>
      )}

      <div className="dolphin">
        <nav className="places" aria-label="Locais">
          <h2>Locais</h2>
          <ul>{place({ kind: 'home' }, <FolderIcon system={ROOT} />, 'Componentes')}</ul>
          {starred.length > 0 && (
            <>
              <h2>Favoritos</h2>
              <ul>{starred.map(systemPlace)}</ul>
            </>
          )}
          <h2>Empresas</h2>
          <ul>{systems.filter((s) => !favorites.includes(s.id)).map(systemPlace)}</ul>
        </nav>

        <div className="view">
          <div key={here} className={`files ${view} ${iconSize}`}>
            {sections.map((section, i) => (
              <section key={section.title ?? i}>
                {section.title && <h2>{section.title}</h2>}
                <div>
                  {section.entries.map((entry) => {
                    const shared = {
                      className: 'file',
                      onPointerEnter: () => setHovered(entry),
                      onPointerLeave: () => setHovered(undefined),
                      onFocus: () => setHovered(entry),
                      onBlur: () => setHovered(undefined),
                    }
                    const content = (
                      <>
                        {entry.icon}
                        <span>{entry.name}</span>
                        {view === 'list' ? <small>{mixed ? `${entry.kind} · ${entry.detail}` : entry.detail}</small> : mixed && entry.kind !== 'pasta' && <small>{entry.kind}</small>}
                      </>
                    )
                    return entry.href ? (
                      <a key={entry.key} {...shared} href={entry.href} target="_blank" rel="noreferrer">
                        {content}
                      </a>
                    ) : (
                      <button key={entry.key} {...shared} title={entry.detail} onClick={entry.run} onContextMenu={entry.onContextMenu}>
                        {content}
                      </button>
                    )
                  })}
                </div>
              </section>
            ))}
            {system?.notice && !found && <p className="notice">{system.notice}</p>}
            {found?.length === 0 && <p className="empty">Nada encontrado. Tente o nome em inglês ou em português{system && !everywhere ? ', ou marque “Em todas as pastas”' : ''}.</p>}
          </div>
          {hovered && (
            <p className="hint" aria-hidden="true">
              {hovered.name} <span>({hovered.kind})</span>
            </p>
          )}
        </div>
      </div>

      <div className="statusbar">
        <span>
          {all.length} {all.length === 1 ? 'item' : 'itens'} · sem vínculo oficial
        </span>
        {system && (
          <a href={system.docsUrl} target="_blank" rel="noreferrer">
            Site oficial ↗
          </a>
        )}
      </div>
    </div>
  )
}
