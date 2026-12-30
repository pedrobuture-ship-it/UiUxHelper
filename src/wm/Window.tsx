import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { layouts, snapAt, snapStyle, type Split, type Zone } from './snap'
import type { Dispatch, Rect, Snap, Win } from './useWindows'

const MIN_W = 340
const MIN_H = 240
const handles = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'] as const

/** O que a janela pede à área de trabalho enquanto é arrastada ou encaixada. */
export interface Snapping {
  preview: (preview: { snap: Exclude<Snap, null>; split?: Split } | null) => void
  /** Mostra ou esconde as divisões no alto da tela. */
  bar: (show: boolean) => void
  snap: (id: string, snap: Exclude<Snap, null>) => void
  layout: (id: string, layout: number, zone: Zone) => void
  /** Ponteiro parado sobre o botão verde (ou saindo dele). */
  hover: (id: string, button: HTMLElement | null) => void
}

interface Props {
  win: Win
  title: string
  icon: ReactNode
  active: boolean
  dispatch: Dispatch
  split: Split
  snapping: Snapping
  onMenu: (e: MouseEvent) => void
  children: ReactNode
}

export function Window({ win, title, icon, active, dispatch, split, snapping, onMenu, children }: Props) {
  const ref = useRef<HTMLElement>(null)

  /** Acompanha o ponteiro até soltar. Coordenadas relativas à área de trabalho. */
  function track(
    e: PointerEvent,
    onMove: (dx: number, dy: number, x: number, y: number, area: DOMRect) => void,
    onEnd?: () => void,
  ) {
    const el = e.currentTarget as HTMLElement
    const area = ref.current!.parentElement!.getBoundingClientRect()
    const start = { x: e.clientX, y: e.clientY }
    el.setPointerCapture(e.pointerId)
    const move = (ev: globalThis.PointerEvent) =>
      onMove(ev.clientX - start.x, ev.clientY - start.y, ev.clientX - area.left, ev.clientY - area.top, area)
    const end = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', end)
      el.removeEventListener('pointercancel', end)
      onEnd?.()
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
  }

  /** Retângulo atual na tela, mesmo quando a janela está encaixada. */
  function currentRect(): Rect {
    const el = ref.current!
    return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }
  }

  function startDrag(e: PointerEvent) {
    if (e.button !== 0 || (e.target as HTMLElement).closest('button')) return
    if (window.matchMedia('(max-width: 700px)').matches) return
    const shown = currentRect()
    const area = ref.current!.parentElement!.getBoundingClientRect()
    const grabX = e.clientX - area.left - shown.x
    const grabY = e.clientY - area.top - shown.y
    // Ao arrastar uma janela encaixada, ela volta ao tamanho original sob o ponteiro.
    const origin = win.snap
      ? { ...win.rect, x: shown.x + grabX - (grabX / shown.w) * win.rect.w, y: shown.y }
      : win.rect
    let zone: Snap = null
    let cell: { layout: number; zone: Zone } | null = null
    let last: Rect | undefined

    track(
      e,
      (dx, dy, x, y, bounds) => {
        if (!last && Math.hypot(dx, dy) < 4) return
        last = {
          ...origin,
          x: Math.max(80 - origin.w, Math.min(origin.x + dx, bounds.width - 80)),
          y: Math.max(0, Math.min(origin.y + dy, bounds.height - 32)),
        }
        // A barra de divisões fica por cima de tudo: o ponteiro pode estar numa parte dela.
        const under = document.elementFromPoint(x + bounds.left, y + bounds.top)
        const part = under?.closest<HTMLElement>('.snap-bar [data-layout]')
        snapping.bar(y <= 48 || !!under?.closest('.snap-bar'))
        cell = part ? { layout: layouts.findIndex((l) => l.id === part.dataset.layout), zone: part.dataset.zone as Zone } : null
        zone = cell || under?.closest('.snap-bar') ? null : snapAt(x, y, bounds.width, bounds.height)
        snapping.preview(cell ? { snap: cell.zone, split: layouts[cell.layout].split } : zone && { snap: zone })
        dispatch({ type: 'place', id: win.id, rect: last, snap: null })
      },
      () => {
        snapping.preview(null)
        snapping.bar(false)
        if (!last || (!zone && !cell)) return
        // Ao encaixar, guarda o retângulo anterior para poder restaurar.
        dispatch({ type: 'place', id: win.id, rect: origin, snap: null })
        if (cell) snapping.layout(win.id, cell.layout, cell.zone)
        else snapping.snap(win.id, zone!)
      },
    )
  }

  function startResize(e: PointerEvent, dir: string) {
    if (e.button !== 0) return
    e.stopPropagation()
    const origin = currentRect()
    track(e, (dx, dy, _x, _y, bounds) => {
      let { x, y, w, h } = origin
      if (dir.includes('e')) w = Math.max(MIN_W, Math.min(origin.w + dx, bounds.width - origin.x))
      if (dir.includes('s')) h = Math.max(MIN_H, Math.min(origin.h + dy, bounds.height - origin.y))
      if (dir.includes('w')) {
        w = Math.max(MIN_W, Math.min(origin.w - dx, origin.x + origin.w))
        x = origin.x + origin.w - w
      }
      if (dir.includes('n')) {
        h = Math.max(MIN_H, Math.min(origin.h - dy, origin.y + origin.h))
        y = origin.y + origin.h - h
      }
      dispatch({ type: 'place', id: win.id, rect: { x, y, w, h }, snap: null })
    })
  }

  const style = win.snap
    ? snapStyle(win.snap, split)
    : { left: win.rect.x, top: win.rect.y, width: win.rect.w, height: win.rect.h }

  return (
    <section
      ref={ref}
      className={`window${active ? ' active' : ''}${win.snap ? ' snapped' : ''}`}
      style={{ ...style, zIndex: win.z, display: win.minimized ? 'none' : undefined }}
      onPointerDownCapture={() => !active && dispatch({ type: 'focus', id: win.id })}
      onContextMenu={onMenu}
      role="dialog"
      aria-label={title}
    >
      <header
        className="titlebar"
        onPointerDown={startDrag}
        onDoubleClick={() => dispatch({ type: 'toggleMax', id: win.id })}
      >
        {icon}
        <span className="title">{title}</span>
        <div className="controls">
          <button aria-label="Minimizar" onClick={() => dispatch({ type: 'minimize', id: win.id })}>
            <svg viewBox="0 0 10 10"><path d="M2 5h6" /></svg>
          </button>
          <button
            aria-label={win.snap === 'max' ? 'Restaurar' : 'Maximizar'}
            onClick={() => {
              snapping.hover(win.id, null)
              dispatch({ type: 'toggleMax', id: win.id })
            }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && snapping.hover(win.id, e.currentTarget)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && snapping.hover(win.id, null)}
          >
            <svg viewBox="0 0 10 10">
              <path d={win.snap === 'max' ? 'M5 2l3 3-3 3-3-3z' : 'M2 5h6M5 2v6'} />
            </svg>
          </button>
          <button className="close" aria-label="Fechar" onClick={() => dispatch({ type: 'close', id: win.id })}>
            <svg viewBox="0 0 10 10"><path d="M2.5 2.5l5 5M7.5 2.5l-5 5" /></svg>
          </button>
        </div>
      </header>
      <div className="window-body">{children}</div>
      {!win.snap &&
        handles.map((dir) => (
          <div key={dir} className={`handle ${dir}`} onPointerDown={(e) => startResize(e, dir)} />
        ))}
    </section>
  )
}
