import { createContext, useContext, useEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { BrDateTimePicker } from '@govbr-ds/react-components'
import { useOverlayHost } from '../overlay'

/** Tema do preview, para o que é montado fora do quadro. */
export const GovContext = createContext(true)

export const themeClass = (dark: boolean) => (dark ? 'gv gv-dark' : 'gv')

/** Monta o que cobre a tela (Modal, Scrim) sobre a janela atual, com o CSS do GOV.BR. */
export function Overlay({ children }: { children: ReactNode }) {
  const host = useOverlayHost()
  const dark = useContext(GovContext)
  return host && createPortal(<div className={themeClass(dark)}>{children}</div>, host)
}

type WithCalendar = Element & { _flatpickr?: { calendarContainer: HTMLElement } }

/**
 * BrDateTimePicker com o calendário no lugar certo. A biblioteca o pendura direto no body, onde o CSS do
 * GOV.BR não vale, e não deixa escolher outro lugar; aqui ele vai para uma caixa que carrega o mesmo CSS.
 */
export function DatePicker(props: ComponentProps<typeof BrDateTimePicker>) {
  const box = useRef<HTMLDivElement>(null)
  const portal = useRef<HTMLDivElement>(null)

  useEffect(() => () => portal.current?.remove(), [])
  // Depois de cada desenho: a biblioteca recria o calendário quando algumas props mudam.
  useEffect(() => {
    const nodes = box.current ? [...box.current.querySelectorAll<WithCalendar>('*')] : []
    const calendar = nodes.find((n) => n._flatpickr)?._flatpickr?.calendarContainer
    if (!calendar) return
    portal.current ??= document.createElement('div')
    // O calendário é um cartão branco nos dois temas.
    portal.current.className = `${themeClass(false)} gv-portal`
    if (!portal.current.isConnected) document.body.append(portal.current)
    if (calendar.parentElement !== portal.current) portal.current.replaceChildren(calendar)
  })

  return (
    <div ref={box} className="gv-field">
      <BrDateTimePicker {...props} />
    </div>
  )
}
