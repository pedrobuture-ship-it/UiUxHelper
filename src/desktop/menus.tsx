import { createContext, useContext } from 'react'
import { similar } from '../systems/compare'
import type { ComponentEntry, DesignSystem } from '../systems/types'
import { layouts, type Zone } from '../wm/snap'
import { windowId, type Dispatch, type Target, type Win } from '../wm/useWindows'
import type { Snapping } from '../wm/Window'
import type { MenuEntry, MenuItem } from './ContextMenu'
import { FolderIcon } from './icons'
import { getPrefs, setPrefs, toggleFavorite, wallpapers } from './prefs'

export const linkTo = (target: Target) => `${location.origin}${location.pathname}#/${windowId(target)}`
export const copy = (text: string) => void navigator.clipboard?.writeText(text).catch(() => {})
export const external = (url: string) => void window.open(url, '_blank', 'noopener,noreferrer')

const zones: [string, string, Zone][] = [
  ['Metade esquerda', 'halves', 'left'],
  ['Metade direita', 'halves', 'right'],
  ['Dois terços à esquerda', 'thirds', 'left'],
  ['Um terço à direita', 'thirds', 'right'],
  ['Metade de cima', 'rows', 'top'],
  ['Metade de baixo', 'rows', 'bottom'],
  ['Canto superior esquerdo', 'quad', 'tl'],
  ['Canto superior direito', 'quad', 'tr'],
  ['Canto inferior esquerdo', 'quad', 'bl'],
  ['Canto inferior direito', 'quad', 'br'],
]

export interface MenuContextValue {
  windows: Win[]
  active?: Win
  dispatch: Dispatch
  snapping: Snapping
  open: (target: Target) => void
  help: () => void
  launcher: () => void
  closeLauncher: () => void
}

export function createMenus({ active, dispatch, snapping, open, help, launcher, closeLauncher }: MenuContextValue) {
  /** Encaixa várias de uma vez. O menu pode ter saído do lançador, que taparia as janelas. */
  const arrange = (items: { target: Target; snap: Zone }[]) => {
    dispatch({ type: 'arrange', items })
    closeLauncher()
  }

  /** Abre lado a lado com o que já está na frente (ou com `from`). */
  const beside = (target: Target, from = active?.target) => {
    if (!from || windowId(from) === windowId(target)) return arrange([{ target, snap: 'left' }])
    arrange([{ target: from, snap: 'left' }, { target, snap: 'right' }])
  }

  const compare = (system: DesignSystem, component: ComponentEntry): MenuItem => {
    const matches = similar(system.id, component.id)
    const self: Target = { kind: 'component', systemId: system.id, componentId: component.id }
    const side = (targets: Target[]) => {
      const all = [self, ...targets]
      const places: Zone[] = all.length === 2 ? ['left', 'right'] : all.length === 3 ? ['left', 'tr', 'br'] : ['tl', 'tr', 'bl', 'br']
      arrange(all.map((target, i) => ({ target, snap: places[i] })))
    }
    const toTarget = (m: (typeof matches)[number]): Target => ({ kind: 'component', systemId: m.system.id, componentId: m.component.id })
    // Para "todos", um de cada empresa.
    const each = matches.filter((m, i) => matches.findIndex((o) => o.system === m.system) === i).slice(0, 3)
    const items: MenuEntry[] = matches.map((m) => ({
      label: m.component.name,
      hint: m.system.name,
      icon: <FolderIcon system={m.system} />,
      run: () => side([toTarget(m)]),
    }))
    if (each.length > 1) items.unshift({ label: `Todos lado a lado (${each.length + 1})`, run: () => side(each.map(toTarget)) }, 'separator')
    return { label: 'Comparar com', disabled: !matches.length, hint: matches.length ? undefined : 'sem similar', items: matches.length ? items : undefined }
  }

  const divide = (win: Win): MenuItem => ({
    label: 'Dividir a tela',
    items: zones.map(([label, layout, zone]) => ({ label, run: () => snapping.layout(win.id, layouts.findIndex((l) => l.id === layout), zone) })),
  })

  const link = (target: Target): MenuItem => ({ label: 'Copiar link', run: () => copy(linkTo(target)) })
  const official = (url: string, label = 'Abrir site oficial ↗'): MenuItem => ({ label, run: () => external(url) })

  const favorite = (system: DesignSystem): MenuItem => ({
    label: getPrefs().favorites.includes(system.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos',
    run: () => toggleFavorite(system.id),
  })

  return {
    component(system: DesignSystem, component: ComponentEntry, from?: Target): MenuEntry[] {
      const target: Target = { kind: 'component', systemId: system.id, componentId: component.id }
      return [
        { label: 'Abrir', run: () => open(target) },
        { label: 'Abrir ao lado', run: () => beside(target, from) },
        compare(system, component),
        'separator',
        link(target),
      ]
    },

    folder(system: DesignSystem): MenuEntry[] {
      const target: Target = { kind: 'folder', systemId: system.id }
      return [{ label: 'Abrir', run: () => open(target) }, { label: 'Abrir ao lado', run: () => beside(target) }, favorite(system), 'separator', link(target), official(system.docsUrl)]
    },

    explorer(system: DesignSystem): MenuEntry[] {
      return [favorite(system), link({ kind: 'folder', systemId: system.id }), official(system.docsUrl), 'separator', { label: 'Atalhos do teclado', hint: 'Alt Shift H', run: help }]
    },

    /** Dentro de um componente ou página aberta; `extra` são as ações que só o visualizador sabe fazer. */
    viewer(system: DesignSystem, component: ComponentEntry, extra: MenuEntry[]): MenuEntry[] {
      const target: Target = { kind: 'component', systemId: system.id, componentId: component.id }
      return [compare(system, component), 'separator', ...extra, 'separator', { label: `Abrir a pasta ${system.name}`, run: () => open({ kind: 'folder', systemId: system.id }) }, link(target)]
    },

    window(win: Win, comparable?: { system: DesignSystem; component: ComponentEntry }): MenuEntry[] {
      const { id } = win
      return [
        win.minimized
          ? { label: 'Restaurar', run: () => dispatch({ type: 'focus', id }) }
          : { label: 'Minimizar', hint: 'Alt Shift M', run: () => dispatch({ type: 'minimize', id }) },
        { label: win.snap === 'max' ? 'Restaurar tamanho' : 'Maximizar', hint: 'Alt Shift Enter', run: () => dispatch({ type: 'toggleMax', id }) },
        divide(win),
        ...(comparable ? [compare(comparable.system, comparable.component)] : []),
        'separator',
        link(win.target),
        { label: 'Fechar as outras', run: () => dispatch({ type: 'closeOthers', id }) },
        { label: 'Fechar', hint: 'Alt Shift W', run: () => dispatch({ type: 'close', id }) },
      ]
    },

    desktop(): MenuEntry[] {
      return [
        { label: 'Lançador de aplicativos', hint: 'Ctrl K', run: launcher },
        { label: 'Mostrar área de trabalho', run: () => dispatch({ type: 'showDesktop' }) },
        'separator',
        { label: 'Organizar ícones', disabled: !Object.keys(getPrefs().positions).length, run: () => setPrefs({ positions: {} }) },
        {
          label: 'Papel de parede',
          items: wallpapers.map((w) => ({
            label: w.name,
            icon: <span className="thumb" data-wallpaper={w.id} />,
            checked: getPrefs().wallpaper === w.id,
            run: () => setPrefs({ wallpaper: w.id }),
          })),
        },
        'separator',
        { label: 'Atalhos do teclado', hint: 'Alt Shift H', run: help },
      ]
    },
  }
}

export type Menus = ReturnType<typeof createMenus>

export const MenusContext = createContext<Menus>(null!)
export const useMenus = () => useContext(MenusContext)
