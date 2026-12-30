import { ComponentIcon } from '../desktop/icons'
import type { DesignSystem } from '../systems/types'
import type { Target } from '../wm/useWindows'

export function Explorer({ system, onOpen }: { system: DesignSystem; onOpen: (target: Target) => void }) {
  return (
    <div className="explorer">
      <div className="address">
        Componentes ▸ {system.vendor} ▸ {system.name}
      </div>
      <div className="files">
        {system.categories.map((category) => (
          <section key={category}>
            <h2>{category}</h2>
            <div>
              {system.components
                .filter((c) => c.category === category)
                .map((c) => (
                  <button
                    key={c.id}
                    className="file"
                    title={c.description}
                    onClick={() => onOpen({ kind: 'component', systemId: system.id, componentId: c.id })}
                  >
                    <ComponentIcon glyph={c.icon} />
                    <span>{c.name}</span>
                  </button>
                ))}
            </div>
          </section>
        ))}
      </div>
      <div className="statusbar">
        <span>
          {system.components.length} {system.components.length === 1 ? 'item' : 'itens'}
        </span>
        <a href={system.docsUrl} target="_blank" rel="noreferrer">
          Documentação oficial ↗
        </a>
      </div>
    </div>
  )
}
