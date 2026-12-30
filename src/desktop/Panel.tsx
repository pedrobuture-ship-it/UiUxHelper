import { useEffect, useState, type ReactNode } from 'react'
import { findComponent } from '../systems/registry'
import type { Dispatch, Win } from '../wm/useWindows'
import { useContextMenu } from './ContextMenu'
import { LauncherIcon } from './icons'
import { useMenus } from './menus'

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <time className="clock" dateTime={now.toISOString()} title={now.toLocaleDateString('pt-BR', { dateStyle: 'full' })}>
      <span>{now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
      <span>{now.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</span>
    </time>
  )
}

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
      <div className="tray" aria-hidden="true">
        <svg viewBox="0 0 16 16"><path d="M2 6h3l4-3v10l-4-3H2zM11 5.5a3.5 3.5 0 0 1 0 5" /></svg>
        <svg viewBox="0 0 16 16"><path d="M1.5 6a10 10 0 0 1 13 0M4 9a6 6 0 0 1 8 0M6.500 11.8a2.500 2.500 0 0 1 3 0" /></svg>
      </div>
      <Clock />
      <button
        className="show-desktop"
        aria-label="Mostrar área de trabalho"
        title="Mostrar área de trabalho"
        onClick={() => dispatch({ type: 'showDesktop' })}
      />
    </footer>
  )
}
