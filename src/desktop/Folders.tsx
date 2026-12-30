import { useState } from 'react'
import { systems } from '../systems/registry'
import { groups, type DesignSystem } from '../systems/types'
import { LicensesLink } from './About'
import { FolderIcon } from './icons'
import { normalize } from './search'

const filters: [string, (s: DesignSystem) => boolean][] = [
  ['Todas', () => true],
  ['Com componentes', (s) => s.components.length > 0],
  ...groups.map((group): [string, (s: DesignSystem) => boolean] => [group, (s) => s.group === group]),
]

/** Pastas da área de trabalho, com busca e filtro por tipo. */
export function Folders({ onOpen }: { onOpen: (systemId: string) => void }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('Todas')
  const q = normalize(query.trim())
  const matches = filters.find(([name]) => name === filter)![1]
  const found = systems.filter((s) => matches(s) && normalize(`${s.name} ${s.vendor} ${s.group}`).includes(q))

  return (
    <div className="folders">
      <search>
        <input
          type="search"
          aria-label="Buscar pasta"
          placeholder="Buscar empresa ou sistema…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && found[0] && onOpen(found[0].id)}
        />
        <div className="filters" role="group" aria-label="Filtrar por tipo">
          {filters.map(([name, test]) => (
            <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name} <small>{systems.filter(test).length}</small>
            </button>
          ))}
        </div>
      </search>
      <ul className="desktop-icons">
        {found.map((system) => (
          <li key={system.id}>
            <button className="file" onClick={() => onOpen(system.id)}>
              <FolderIcon system={system} />
              <span>{system.name}</span>
              <small>{system.vendor}</small>
            </button>
          </li>
        ))}
      </ul>
      <p role="status">{found.length === 0 ? 'Nenhuma pasta encontrada.' : found.length < systems.length ? `${found.length} de ${systems.length} pastas` : ''}</p>
      <p className="about">
        Projeto independente, sem vínculo com as empresas citadas. <LicensesLink />
      </p>
    </div>
  )
}
