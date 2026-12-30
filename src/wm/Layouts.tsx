import type { PointerEvent, ReactNode } from 'react'
import { cells, layouts, overlaps, snapStyle, zoneNames, type Layout, type Split, type Zone } from './snap'
import type { Dispatch, Win } from './useWindows'

/** As quatro divisões em miniatura. Cada parte é um botão. */
export function LayoutPicker({ onPick }: { onPick?: (layout: Layout, zone: Zone) => void }) {
  return (
    <div className="layouts">
      {layouts.map((layout) => (
        <div key={layout.id} className="layout" role="group" aria-label={layout.label}>
          {layout.zones.map((zone) => (
            <button
              key={zone}
              data-layout={layout.id}
              data-zone={zone}
              style={snapStyle(zone, layout.split)}
              aria-label={`${layout.label}: ${zoneNames[zone]}`}
              title={`${layout.label}: ${zoneNames[zone]}`}
              onClick={() => onPick?.(layout, zone)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

/** Janelas visíveis que estão encaixadas em alguma parte. */
const tiled = (windows: Win[]) =>
  windows.filter((w): w is Win & { snap: Zone } => !w.minimized && w.snap !== null && w.snap !== 'max')

/** O que ainda cabe oferecer: partes livres do arranjo e janelas que não estão nele. */
export function assistOptions(windows: Win[], zones: Zone[]) {
  const placed = tiled(windows)
  return {
    free: zones.filter((zone) => !placed.some((w) => overlaps(w.snap, zone))),
    candidates: windows.filter((w) => !placed.some((p) => p.id === w.id && zones.some((zone) => overlaps(p.snap, zone)))),
  }
}

/** Depois de encaixar uma janela, sugere outra para cada parte vazia. */
export function Assist({ windows, split, zones, describe, onPick }: {
  windows: Win[]
  split: Split
  zones: Zone[]
  describe: (win: Win) => { title: string; icon: ReactNode }
  onPick: (id: string, zone: Zone) => void
}) {
  const { free, candidates } = assistOptions(windows, zones)
  if (!candidates.length) return null
  return free.map((zone, i) => (
    <div key={zone} className="assist" style={snapStyle(zone, split)} role="group" aria-label={`Escolha a janela para: ${zoneNames[zone]}`}>
      <div>
        {candidates.map((win, j) => {
          const { title, icon } = describe(win)
          return (
            <button key={win.id} autoFocus={i === 0 && j === 0} onClick={() => onPick(win.id, zone)}>
              {icon}
              <span>{title}</span>
            </button>
          )
        })}
      </div>
    </div>
  ))
}

/** Linhas entre janelas encaixadas: arrastar uma redimensiona os dois lados. */
export function Dividers({ windows, split, dispatch }: { windows: Win[]; split: Split; dispatch: Dispatch }) {
  const placed = tiled(windows)
  const has = (cell: string) => placed.filter((w) => cells[w.snap].includes(cell))
  const [tl, tr, bl, br] = [has('tl'), has('tr'), has('bl'), has('br')]

  const drag = (axis: 'x' | 'y') => (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    const el = e.currentTarget
    const area = el.parentElement!.getBoundingClientRect()
    el.setPointerCapture(e.pointerId)
    const move = (ev: globalThis.PointerEvent) => {
      const size = axis === 'x' ? area.width : area.height
      const at = axis === 'x' ? ev.clientX - area.left : ev.clientY - area.top
      // Cada lado guarda um mínimo para continuar usável.
      const min = Math.min(0.45, (axis === 'x' ? 300 : 180) / size)
      dispatch({ type: 'split', split: { [axis]: Math.max(min, Math.min(at / size, 1 - min)) } })
    }
    const end = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('lostpointercapture', end)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('lostpointercapture', end)
  }

  /** Fica logo acima das janelas que separa, e abaixo das que passarem na frente. */
  const z = (...groups: Win[][]) => Math.max(...groups.flat().map((w) => w.z))
  const percent = (n: number) => `${n * 100}%`

  // Vertical: precisa de janela dos dois lados na mesma faixa.
  const top = tl.length > 0 && tr.length > 0
  const bottom = bl.length > 0 && br.length > 0
  const left = tl.length > 0 && bl.length > 0 && tl.some((w) => w.snap !== 'left')
  const right = tr.length > 0 && br.length > 0 && tr.some((w) => w.snap !== 'right')

  return (
    <>
      {(top || bottom) && (
        <div
          className="divider vertical"
          role="separator"
          aria-orientation="vertical"
          style={{ left: percent(split.x), top: top ? 0 : percent(split.y), bottom: bottom ? 0 : percent(1 - split.y), zIndex: z(tl, tr, bl, br) }}
          onPointerDown={drag('x')}
        />
      )}
      {(left || right) && (
        <div
          className="divider horizontal"
          role="separator"
          aria-orientation="horizontal"
          style={{ top: percent(split.y), left: left ? 0 : percent(split.x), right: right ? 0 : percent(1 - split.x), zIndex: z(tl, tr, bl, br) }}
          onPointerDown={drag('y')}
        />
      )}
    </>
  )
}
