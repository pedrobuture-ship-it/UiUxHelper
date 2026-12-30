import { useEffect, useState, type KeyboardEvent } from 'react'
import type { Target } from '../wm/useWindows'
import { LicensesLink } from './About'
import { useContextMenu } from './ContextMenu'
import { ComponentIcon, FolderIcon, LauncherIcon } from './icons'
import { useMenus } from './menus'
import { usePrefs } from './prefs'
import { expand, normalize, search, type Result } from './search'

const limit = 50

/** Destaca o primeiro trecho do nome que casa com o que foi digitado. */
function Name({ text, query }: { text: string; query: string }) {
  // Sem acentos o texto mantém o tamanho, então os índices valem para o original.
  const plain = normalize(text)
  for (const term of normalize(query).split(/\s+/).filter(Boolean).flatMap(expand)) {
    const at = plain.indexOf(term)
    if (at >= 0)
      return (
        <span>
          {text.slice(0, at)}
          <mark>{text.slice(at, at + term.length)}</mark>
          {text.slice(at + term.length)}
        </span>
      )
  }
  return <span>{text}</span>
}

export function Launcher({ onOpen }: { onOpen: (target: Target) => void }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const found = search(query, usePrefs().favorites)
  const results = found.slice(0, limit)
  const menu = useContextMenu()
  const menus = useMenus()

  useEffect(() => {
    document.getElementById(`result-${selected}`)?.scrollIntoView({ block: 'nearest' })
  }, [selected, query])

  const open = ({ system, component }: Result) =>
    onOpen(component ? { kind: 'component', systemId: system.id, componentId: component.id } : { kind: 'folder', systemId: system.id })

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step && results.length) {
      e.preventDefault()
      setSelected((selected + step + results.length) % results.length)
    } else if (e.key === 'Enter' && results[selected]) {
      open(results[selected])
    } else if (e.key === 'Escape' && query) {
      // O primeiro Esc limpa a busca; o segundo fecha o lançador.
      e.preventDefault()
      e.stopPropagation()
      setQuery('')
      setSelected(0)
    }
  }

  return (
    <nav className="launcher" aria-label="Lançador de aplicativos">
      <header>
        <LauncherIcon />
        <input
          autoFocus
          type="search"
          role="combobox"
          aria-label="Pesquisar"
          aria-expanded="true"
          aria-controls="launcher-results"
          aria-activedescendant={results.length ? `result-${selected}` : undefined}
          placeholder="Pesquisar: botão, tabela, carbon cor…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelected(0)
          }}
          onKeyDown={onKeyDown}
        />
      </header>
      <h2 role="status">
        {!query.trim() ? 'Pastas' : found.length > limit ? `${limit} de ${found.length} resultados` : `${found.length} ${found.length === 1 ? 'resultado' : 'resultados'}`}
      </h2>
      <ul className="launcher-list" id="launcher-results" role="listbox">
        {results.map((result, i) => {
          const { system, component } = result
          return (
            <li
              key={`${system.id}/${component?.id ?? ''}`}
              id={`result-${i}`}
              role="option"
              aria-selected={i === selected}
              onMouseMove={() => setSelected(i)}
              onClick={() => open(result)}
              onContextMenu={(e) => menu(e, component ? menus.component(system, component) : menus.folder(system))}
            >
              {component ? <ComponentIcon glyph={component.icon} /> : <FolderIcon system={system} />}
              <span className="result">
                <Name text={component?.name ?? system.name} query={query} />
                <small>{component?.description ?? system.vendor}</small>
              </span>
              {component && (
                <span className="where">
                  <i style={{ background: system.color }} />
                  {system.name}
                </span>
              )}
            </li>
          )
        })}
      </ul>
      {!results.length && <p className="empty">Nada encontrado. Tente o nome em inglês ou em português, como “botão” ou “tabela”.</p>}
      <footer>
        <span>↑ ↓ escolhe · Enter abre · Ctrl K</span>
        <span>
          Buture Tech · <LicensesLink />
        </span>
      </footer>
    </nav>
  )
}
