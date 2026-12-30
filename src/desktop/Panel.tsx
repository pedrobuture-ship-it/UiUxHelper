import type { ReactNode } from 'react'
import { findComponent } from '../systems/registry'
import type { Dispatch, Win } from '../wm/useWindows'
import { useContextMenu } from './ContextMenu'
import { LauncherIcon } from './icons'
import { useMenus } from './menus'
import { setPrefs, usePrefs } from './prefs'

interface Props {
  windows: Win[]
  activeId?: string
  describe: (win: Win) => { title: string; icon: ReactNode }
  dispatch: Dispatch
  floating: boolean
  launcherOpen: boolean
  onToggleLauncher: () => void
}

export function Panel({ windows, activeId, describe, dispatch, floating, launcherOpen, onToggleLauncher }: Props) {
  const menu = useContextMenu()
  const menus = useMenus()
  const { dark } = usePrefs()

  return (
    <footer className={`panel${floating ? ' floating' : ''}`} onContextMenu={(e) => menu(e, menus.desktop())}>
      <button className="kickoff" aria-label="Lançador de aplicativos" aria-expanded={launcherOpen} onClick={onToggleLauncher}>
        <LauncherIcon />
      </button>
      <div className="tasks">
        {windows.map((win) => {
          const { title, icon } = describe(win)
          const active = win.id === activeId
          return (
            <button
              key={win.id}
              title={title}
              className={`task${active ? ' active' : ''}${win.minimized ? ' minimized' : ''}`}
              onClick={() => dispatch({ type: active ? 'minimize' : 'focus', id: win.id })}
              onContextMenu={(e) =>
                menu(e, menus.window(win, win.target.kind === 'component' ? findComponent(win.target.systemId, win.target.componentId) : undefined))
              }
            >
              {icon}
              <span>{title}</span>
            </button>
          )
        })}
      </div>
      <div className="tray">
        <svg className="deco" aria-hidden="true" viewBox="0 0 16 16"><path d="M2 6h3l4-3v10l-4-3H2zM11 5.5a3.5 3.5 0 0 1 0 5" /></svg>
        <button type="button" aria-label="Tema escuro" title="Tema escuro" aria-pressed={dark} onClick={() => setPrefs({ dark: !dark })}>
          <svg aria-hidden="true" viewBox="0 0 16 16">
            {dark ? (
              <path d="M13.5 9.800A5.800 5.800 0 0 1 6.200 2.500a5.800 5.800 0 1 0 7.300 7.300z" />
            ) : (
              <path d="M8 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.500 1.500M11.500 11.500 13 13M3 13l1.500-1.500M11.500 4.500 13 3" />
            )}
          </svg>
        </button>
        <button
          type="button"
          aria-label="Idioma: português do Brasil"
          title="Idioma"
          aria-haspopup="menu"
          onClick={(e) => {
            const at = e.currentTarget.getBoundingClientRect()
            menu(e, [{ label: 'Português (Brasil)', checked: true, run: () => {} }, 'separator', { label: 'Outros idiomas em breve', disabled: true }], { x: at.right + 6, y: at.top })
          }}
        >
          PT-BR
        </button>
      </div>
      <button
        className="show-desktop"
        aria-label="Mostrar área de trabalho"
        title="Mostrar área de trabalho"
        onClick={() => dispatch({ type: 'showDesktop' })}
      />
    </footer>
  )
}
