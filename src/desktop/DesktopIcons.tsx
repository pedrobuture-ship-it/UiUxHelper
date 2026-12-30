import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react'
import { systems } from '../systems/registry'
import type { Target } from '../wm/useWindows'
import { useContextMenu } from './ContextMenu'
import { FolderIcon } from './icons'
import { useMenus } from './menus'
import { setPrefs, usePrefs, type Prefs } from './prefs'

/** Tamanho de uma vaga da grade e a margem da área de trabalho, em px. */
const cell = { w: 94, h: 118 }
const pad = 12

type Positions = Prefs['positions']

/** Quem foi arrastado fica onde está, se couber; os outros ocupam as vagas livres de cima para baixo. */
function arrange(ids: string[], saved: Positions, cols: number, rows: number): Positions {
  const places: Positions = {}
  const taken = new Set<string>()
  for (const id of ids) {
    const at = saved[id]
    if (!at || at[0] >= cols || at[1] >= rows || taken.has(at.join())) continue
    places[id] = at
    taken.add(at.join())
  }
  let next = 0
  for (const id of ids) {
    if (places[id]) continue
    while (taken.has([Math.floor(next / rows), next % rows].join())) next++
    places[id] = [Math.floor(next / rows), next % rows]
    taken.add(places[id].join())
  }
  return places
}

const narrow = window.matchMedia('(max-width: 700px)')
const useNarrow = () =>
  useSyncExternalStore(
    (listener) => {
      narrow.addEventListener('change', listener)
      return () => narrow.removeEventListener('change', listener)
    },
    () => narrow.matches,
  )

export function DesktopIcons({ onOpen }: { onOpen: (target: Target) => void }) {
  const list = useRef<HTMLUListElement>(null)
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null)
  const dragged = useRef(false)
  const free = !useNarrow()
  const { positions } = usePrefs()
  const menu = useContextMenu()
  const menus = useMenus()

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }))
    observer.observe(list.current!.parentElement!)
    return () => observer.disconnect()
  }, [])

  const ids = systems.map((s) => s.id)
  const rows = Math.max(1, Math.floor((size.h - pad * 2) / cell.h))
  const cols = Math.max(Math.floor((size.w - pad * 2) / cell.w), Math.ceil(ids.length / rows))
  const places = arrange(ids, positions, cols, rows)

  function start(e: PointerEvent<HTMLButtonElement>, id: string) {
    dragged.current = false
    if (!free || e.button !== 0) return
    const el = e.currentTarget
    const from = { x: e.clientX, y: e.clientY }
    const [col, row] = places[id]
    let delta = { dx: 0, dy: 0 }
    el.setPointerCapture(e.pointerId)

    const move = (ev: globalThis.PointerEvent) => {
      delta = { dx: ev.clientX - from.x, dy: ev.clientY - from.y }
      if (!dragged.current && Math.hypot(delta.dx, delta.dy) < 6) return
      dragged.current = true
      setDrag({ id, ...delta })
    }
    const end = (ev: globalThis.PointerEvent) => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', end)
      el.removeEventListener('pointercancel', end)
      setDrag(null)
      if (!dragged.current || ev.type === 'pointercancel') return
      const to: [number, number] = [
        Math.max(0, Math.min(cols - 1, Math.round(col + delta.dx / cell.w))),
        Math.max(0, Math.min(rows - 1, Math.round(row + delta.dy / cell.h))),
      ]
      const other = ids.find((o) => o !== id && places[o][0] === to[0] && places[o][1] === to[1])
      // Vaga ocupada: as duas pastas trocam de lugar.
      setPrefs({ positions: { ...places, [id]: to, ...(other && { [other]: [col, row] as [number, number] }) } })
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
  }

  return (
    <ul ref={list} className={`desktop-icons${free ? ' free' : ''}`}>
      {systems.map((system) => {
        const [col, row] = places[system.id]
        const moving = drag?.id === system.id
        return (
          <li
            key={system.id}
            className={moving ? 'moving' : undefined}
            style={free ? { left: pad + col * cell.w, top: pad + row * cell.h, translate: moving ? `${drag.dx}px ${drag.dy}px` : undefined } : undefined}
          >
            <button
              className="file"
              onPointerDown={(e) => start(e, system.id)}
              // Soltar depois de arrastar não abre a pasta.
              onClick={() => !dragged.current && onOpen({ kind: 'folder', systemId: system.id })}
              onContextMenu={(e) => menu(e, menus.folder(system))}
            >
              <FolderIcon system={system} />
              <span>{system.name}</span>
              <small>{system.vendor}</small>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
