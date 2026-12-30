import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Boundary } from './apps/Boundary'
import { ComponentViewer } from './apps/ComponentViewer'
import { Explorer } from './apps/Explorer'
import { Licenses, LicensesIcon } from './apps/Licenses'
import { LicensesLink } from './desktop/About'
import { useContextMenu } from './desktop/ContextMenu'
import { DesktopIcons } from './desktop/DesktopIcons'
import { usePrefs } from './desktop/prefs'
import { createMenus, MenusContext } from './desktop/menus'
import { ComponentIcon, FolderIcon, ROOT } from './desktop/icons'
import { Launcher } from './desktop/Launcher'
import { Panel } from './desktop/Panel'
import { findComponent, systems } from './systems/registry'
import { Assist, Dividers, LayoutPicker } from './wm/Layouts'
import { ShortcutsDialog, useShortcuts } from './wm/Shortcuts'
import { layouts, snapStyle } from './wm/snap'
import { useWindows, windowId, type Target, type Win } from './wm/useWindows'
import { useSnapping } from './wm/useSnapping'
import { Window } from './wm/Window'

/** Link direto: #/<design-system>/<componente>, #/<design-system>, #/componentes ou #/licencas */
function targetFromHash(): Target | undefined {
  const [systemId, componentId] = location.hash.replace(/^#\/?/, '').split('/')
  if (componentId) {
    return findComponent(systemId, componentId) && { kind: 'component', systemId, componentId }
  }
  if (systemId === 'componentes') return { kind: 'home' }
  if (systemId === 'licencas') return { kind: 'licenses' }
  return systems.some((s) => s.id === systemId) ? { kind: 'folder', systemId } : undefined
}

function describe(win: Win) {
  const { target } = win
  if (target.kind === 'home') return { title: 'Componentes', icon: <FolderIcon system={ROOT} /> }
  if (target.kind === 'licenses') return { title: 'Licenças', icon: <ComponentIcon glyph={LicensesIcon} /> }
  if (target.kind === 'folder') {
    const system = systems.find((s) => s.id === target.systemId)!
    return { title: system.name, icon: <FolderIcon system={system} /> }
  }
  const { system, component } = findComponent(target.systemId, target.componentId)!
  return { title: `${component.name} — ${system.name}`, icon: <ComponentIcon glyph={component.icon} /> }
}

export function App() {
  const { windows, split, active, dispatch, restored } = useWindows()
  // Lido antes de qualquer efeito trocar o endereço.
  const [linked] = useState(targetFromHash)
  const [launcherOpen, setLauncherOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const { preview, bar, flyout, assist, snapping, closeAssist, flyoutEvents } = useSnapping(windows, dispatch)
  const booted = useRef(false)

  const open = useCallback(
    (target: Target) => {
      dispatch({ type: 'open', target })
      setLauncherOpen(false)
    },
    [dispatch],
  )

  useEffect(() => {
    const fromHash = () => {
      const target = targetFromHash()
      if (target) open(target)
    }
    // Só na primeira visita, sem link direto, abre uma pasta. Depois voltam as janelas de antes.
    const first = linked ?? (restored ? undefined : ({ kind: 'folder', systemId: systems[0].id } as const))
    if (first) open(first)
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [open, linked, restored])

  useEffect(() => {
    // Na primeira renderização ainda não há janelas: não apaga o link direto.
    if (!booted.current) {
      booted.current = windows.length > 0
      if (!booted.current) return
    }
    history.replaceState(null, '', active ? `#/${windowId(active.target)}` : location.pathname + location.search)
  }, [active && windowId(active.target), windows.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLauncherOpen(false)
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setLauncherOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const menu = useContextMenu()
  const { wallpaper, dark } = usePrefs()
  // No <html>, para valer também nos menus, que são montados fora do aplicativo.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  const menus = createMenus({ windows, active, dispatch, snapping, open, help: () => setHelp(true), launcher: () => setLauncherOpen(true), closeLauncher: () => setLauncherOpen(false) })

  useShortcuts({
    active,
    dispatch,
    help: () => setHelp((h) => !h),
    dismiss: closeAssist,
    snap: (id, snap) => (snap ? snapping.snap(id, snap) : dispatch({ type: 'snap', id, snap })),
    layout: (id, index) => snapping.layout(id, index, layouts[index].zones[0]),
  })

  return (
    <MenusContext.Provider value={menus}>
    <div className="shell" data-wallpaper={wallpaper}>
      <main
        className="desktop"
        onPointerDown={() => setLauncherOpen(false)}
        onContextMenu={(e) => !(e.target as Element).closest('.window, .assist, .flyout, .divider') && menu(e, menus.desktop())}
      >
        <DesktopIcons onOpen={open} />
        <p className="about">
          UiUxHelper, criado por Pedro Buture. Projeto independente, sem vínculo com as empresas citadas. <LicensesLink />
        </p>

        {preview && <div className="snap-preview" style={snapStyle(preview.snap, preview.split ?? split)} />}
        {bar && (
          <div className="snap-bar">
            <LayoutPicker />
          </div>
        )}

        {windows.map((win) => {
          const { target } = win
          return (
            <Window
              key={win.id}
              win={win}
              {...describe(win)}
              active={win.id === active?.id}
              dispatch={dispatch}
              split={split}
              snapping={snapping}
              onMenu={(e) => menu(e, menus.window(win, target.kind === 'component' ? findComponent(target.systemId, target.componentId) : undefined))}
            >
              {target.kind === 'licenses' ? (
                <Licenses />
              ) : target.kind !== 'component' ? (
                <Explorer win={win} active={win.id === active?.id} dispatch={dispatch} onOpen={open} />
              ) : (
                <Boundary>
                  <ComponentViewer {...findComponent(target.systemId, target.componentId)!} />
                </Boundary>
              )}
            </Window>
          )
        })}
        <Dividers windows={windows} split={split} dispatch={dispatch} />
        {assist && (
          <Assist
            windows={windows}
            split={split}
            zones={assist}
            describe={describe}
            onPick={(id, zone) => dispatch({ type: 'snap', id, snap: zone })}
          />
        )}
        {flyout && (
          <div className="flyout" style={{ left: flyout.x, top: flyout.y }} {...flyoutEvents}>
            <LayoutPicker onPick={(layout, zone) => snapping.layout(flyout.id, layouts.indexOf(layout), zone)} />
          </div>
        )}
      </main>
      {help && <ShortcutsDialog onClose={() => setHelp(false)} />}

      {launcherOpen && <Launcher onOpen={open} />}
      <Panel
        floating={!windows.some((w) => w.snap && !w.minimized)}
        windows={windows}
        activeId={active?.id}
        describe={describe}
        dispatch={dispatch}
        launcherOpen={launcherOpen}
        onToggleLauncher={() => setLauncherOpen((o) => !o)}
      />
    </div>
    </MenusContext.Provider>
  )
}
