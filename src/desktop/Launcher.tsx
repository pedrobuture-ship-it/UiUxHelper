import { useState } from 'react'
import { systems } from '../systems/registry'
import type { Target } from '../wm/useWindows'
import { LicensesLink } from './About'
import { ComponentIcon, FolderIcon, LauncherIcon } from './icons'
import { normalize } from './search'

export function Launcher({ onOpen }: { onOpen: (target: Target) => void }) {
  const [query, setQuery] = useState('')
  const q = normalize(query.trim())
  const groups = systems
    .map((system) => ({
      system,
      components: system.components.filter((c) =>
        normalize(`${c.name} ${c.category} ${system.name} ${system.vendor} ${system.group}`).includes(q),
      ),
    }))
    .filter((g) => g.components.length > 0 || normalize(`${g.system.name} ${g.system.vendor} ${g.system.group}`).includes(q))
  const first = groups[0]

  return (
    <nav className="launcher" aria-label="Lançador de aplicativos">
      <header>
        <LauncherIcon />
        <input
          autoFocus
          type="search"
          placeholder="Pesquisar componentes e fundamentos…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && first) {
              const systemId = first.system.id
              const component = first.components[0]
              onOpen(component ? { kind: 'component', systemId, componentId: component.id } : { kind: 'folder', systemId })
            }
          }}
        />
      </header>
      <div className="launcher-list">
        {groups.map(({ system, components }) => (
          <div key={system.id}>
            <button className="launcher-group" onClick={() => onOpen({ kind: 'folder', systemId: system.id })}>
              <FolderIcon system={system} /> {system.name} <small>{system.vendor}</small>
            </button>
            {system.categories.map((category) => {
              const items = components.filter((c) => c.category === category)
              return (
                items.length > 0 && (
                  <section key={category}>
                    <h2>{category}</h2>
                    {items.map((c) => (
                      <button
                        key={c.id}
                        className="launcher-item"
                        onClick={() => onOpen({ kind: 'component', systemId: system.id, componentId: c.id })}
                      >
                        <ComponentIcon glyph={c.icon} /> <span>{c.name}</span> <small>{c.description}</small>
                      </button>
                    ))}
                  </section>
                )
              )
            })}
          </div>
        ))}
        {!first && <p className="empty">Nada encontrado.</p>}
      </div>
      <footer>
        Buture Tech · projeto independente · <LicensesLink />
      </footer>
    </nav>
  )
}
