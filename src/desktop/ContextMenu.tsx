import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export interface MenuItem {
  label: string
  icon?: ReactNode
  /** Texto apagado à direita. */
  hint?: string
  disabled?: boolean
  /** Presente, o item vira uma opção que pode estar marcada. */
  checked?: boolean
  run?: () => void
  items?: MenuEntry[]
}
export type MenuEntry = MenuItem | 'separator'

/** `at` fixa onde o menu abre; sem ele, abre no ponteiro. */
type Open = (event: MouseEvent, items: MenuEntry[], at?: { x: number; y: number }) => void
const MenuContext = createContext<Open>(() => {})
export const useContextMenu = () => useContext(MenuContext)

/** Onde o menu do navegador é mais útil que o nosso: digitar, copiar texto, abrir link. */
function wantsNative(e: MouseEvent) {
  if (e.shiftKey && e.button === 2) return true
  const target = e.target as Element
  if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), pre, code, a[target="_blank"]')) return true
  const selection = window.getSelection()
  return !!selection && !selection.isCollapsed && selection.containsNode(target, true)
}

interface State {
  x: number
  y: number
  items: MenuEntry[]
  from: HTMLElement | null
}

export function ContextMenuProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<State | null>(null)

  const open = useCallback<Open>((e, items, at) => {
    // Alguns exemplos têm o próprio menu de contexto: ele vence.
    if (e.defaultPrevented) return
    // Só o menu mais de dentro responde.
    e.stopPropagation()
    if (wantsNative(e) || !items.length) return
    e.preventDefault()
    setMenu((before) => ({ x: at?.x ?? e.clientX, y: at?.y ?? e.clientY, items, from: before?.from ?? (document.activeElement as HTMLElement | null) }))
  }, [])

  const close = useCallback(
    (restore: boolean) => {
      if (restore) menu?.from?.focus()
      setMenu(null)
    },
    [menu],
  )

  useEffect(() => {
    if (!menu) return
    const outside = (e: Event) => !(e.target as Element).closest?.('.menu') && setMenu(null)
    const gone = () => setMenu(null)
    window.addEventListener('pointerdown', outside, true)
    window.addEventListener('wheel', outside, true)
    window.addEventListener('blur', gone)
    window.addEventListener('resize', gone)
    return () => {
      window.removeEventListener('pointerdown', outside, true)
      window.removeEventListener('wheel', outside, true)
      window.removeEventListener('blur', gone)
      window.removeEventListener('resize', gone)
    }
  }, [menu])

  return (
    <MenuContext.Provider value={open}>
      {children}
      {menu && createPortal(<Menu key={`${menu.x},${menu.y}`} items={menu.items} at={menu} close={close} />, document.body)}
    </MenuContext.Provider>
  )
}

interface MenuProps {
  items: MenuEntry[]
  /** Canto do menu; em submenu, `left` é onde ele encosta se não couber à direita. */
  at: { x: number; y: number; left?: number }
  close: (restore: boolean) => void
  /** Só em submenu: fecha este nível e volta ao item que o abriu. */
  back?: () => void
  focusFirst?: boolean
  /** Só em submenu: o ponteiro chegou nele. */
  onEnter?: () => void
}

function Menu({ items, at, close, back, focusFirst, onEnter }: MenuProps) {
  // Quem vai em diagonal até o submenu passa por cima de outros itens: ele só troca se o ponteiro parar num deles.
  const later = useRef(0)
  const keep = () => clearTimeout(later.current)
  useEffect(() => keep, [])
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ left: at.x, top: at.y, visibility: 'hidden' as 'hidden' | 'visible' })
  const [sub, setSub] = useState<{ index: number; x: number; y: number; left: number; focus: boolean } | null>(null)

  const buttons = () => [...ref.current!.querySelectorAll<HTMLButtonElement>(':scope > button:not(:disabled)')]

  // Mede antes de mostrar, para não sair da tela.
  useLayoutEffect(() => {
    const { width, height } = ref.current!.getBoundingClientRect()
    let left = at.x
    if (left + width > innerWidth - 4) left = Math.max(4, at.left === undefined ? innerWidth - width - 4 : at.left - width)
    setPosition({ left, top: Math.max(4, Math.min(at.y, innerHeight - height - 4)), visibility: 'visible' })
  }, [at.x, at.y, at.left])

  useEffect(() => {
    if (position.visibility === 'hidden') return
    if (focusFirst) buttons()[0]?.focus()
    else if (!back) ref.current!.focus()
  }, [position.visibility])

  const openSub = (index: number, button: HTMLElement, focus: boolean) => {
    const r = button.getBoundingClientRect()
    setSub({ index, x: r.right - 2, y: r.top - 5, left: r.left + 2, focus })
  }

  const closeSub = () => {
    const parent = sub && ref.current!.querySelector<HTMLElement>(`:scope > [data-index="${sub.index}"]`)
    setSub(null)
    parent?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    // O submenu trata as próprias teclas.
    e.stopPropagation()
    const list = buttons()
    const now = list.indexOf(document.activeElement as HTMLButtonElement)
    const go = (i: number) => list[(i + list.length) % list.length]?.focus()
    if (e.key === 'ArrowDown') go(now + 1)
    else if (e.key === 'ArrowUp') go(now < 0 ? -1 : now - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(-1)
    else if (e.key === 'ArrowRight') {
      const index = Number(list[now]?.dataset.index)
      const item = items[index]
      if (item && item !== 'separator' && item.items) openSub(index, list[now], true)
    } else if (e.key === 'ArrowLeft') back?.()
    else if (e.key === 'Escape') back ? back() : close(true)
    else if (e.key === 'Tab') close(true)
    else return
    e.preventDefault()
  }

  const current = sub && items[sub.index]

  return (
    <div ref={ref} className="menu" role="menu" tabIndex={-1} style={position} onKeyDown={onKeyDown} onPointerEnter={onEnter} onContextMenu={(e) => e.preventDefault()}>
      {items.map((item, i) =>
        item === 'separator' ? (
          <hr key={i} />
        ) : (
          <button
            key={i}
            data-index={i}
            role={item.checked === undefined ? 'menuitem' : 'menuitemradio'}
            aria-checked={item.checked}
            aria-haspopup={item.items ? 'menu' : undefined}
            aria-expanded={item.items ? sub?.index === i : undefined}
            disabled={item.disabled}
            tabIndex={-1}
            onPointerMove={(e) => {
              const button = e.currentTarget
              button.focus()
              keep()
              if (sub?.index === i) return
              const swap = () => (item.items ? openSub(i, button, false) : setSub(null))
              if (sub) later.current = window.setTimeout(swap, 300)
              else swap()
            }}
            onClick={(e) => {
              if (item.items) return openSub(i, e.currentTarget, e.detail === 0)
              close(false)
              item.run?.()
            }}
          >
            <span className="menu-icon">{item.icon ?? (item.checked ? '●' : null)}</span>
            <span className="menu-label">{item.label}</span>
            {item.hint && <small>{item.hint}</small>}
            {item.items && <span className="menu-arrow">▸</span>}
          </button>
        ),
      )}
      {current && current !== 'separator' && current.items && (
        <Menu key={sub.index} items={current.items} at={sub} close={close} back={closeSub} focusFirst={sub.focus} onEnter={keep} />
      )}
    </div>
  )
}
