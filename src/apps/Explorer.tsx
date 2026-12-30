import { BookOpenRegular, CodeRegular, ColorRegular, RocketRegular } from '@fluentui/react-icons'
import { useContextMenu } from '../desktop/ContextMenu'
import { ComponentIcon } from '../desktop/icons'
import { useMenus } from '../desktop/menus'
import type { DesignSystem, DocLink } from '../systems/types'
import type { Target } from '../wm/useWindows'

const docIcons: Record<DocLink['kind'], typeof BookOpenRegular> = {
  components: BookOpenRegular,
  foundations: ColorRegular,
  start: RocketRegular,
  repo: CodeRegular,
}

export function Explorer({ system, onOpen }: { system: DesignSystem; onOpen: (target: Target) => void }) {
  const docs = system.docs ?? []
  const count = system.components.length + docs.length
  const menu = useContextMenu()
  const menus = useMenus()

  return (
    <div className="explorer" onContextMenu={(e) => menu(e, menus.explorer(system))}>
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
                    onContextMenu={(e) => menu(e, menus.component(system, c, { kind: 'folder', systemId: system.id }))}
                    onClick={() => onOpen({ kind: 'component', systemId: system.id, componentId: c.id })}
                  >
                    <ComponentIcon glyph={c.icon} />
                    <span>{c.name}</span>
                  </button>
                ))}
            </div>
          </section>
        ))}
        {docs.length > 0 && (
          <section>
            <h2>Documentação oficial</h2>
            <div>
              {docs.map((doc) => (
                <a key={doc.url} className="file" href={doc.url} title={doc.url} target="_blank" rel="noreferrer">
                  <ComponentIcon glyph={docIcons[doc.kind]} />
                  <span>{doc.name} ↗</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
      <div className="statusbar">
        <span>
          {count} {count === 1 ? 'item' : 'itens'} · sem vínculo oficial
        </span>
        <a href={system.docsUrl} target="_blank" rel="noreferrer">
          Site oficial ↗
        </a>
      </div>
    </div>
  )
}
