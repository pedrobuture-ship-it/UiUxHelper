import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { assistOptions } from './Layouts'
import { layoutOf, layouts, type Zone } from './snap'
import type { Dispatch, Win } from './useWindows'
import type { Snapping } from './Window'

type Preview = Parameters<Snapping['preview']>[0]

/** Largura do quadro que abre no botão verde, em px (ver .flyout). */
const flyoutWidth = 188

/** Estado do que aparece por cima das janelas ao encaixar: prévia, barra, quadro e sugestões. */
export function useSnapping(windows: Win[], dispatch: Dispatch) {
  const [preview, setPreview] = useState<Preview>(null)
  const [bar, setBar] = useState(false)
  const [flyout, setFlyout] = useState<{ id: string; x: number; y: number } | null>(null)
  const [assist, setAssist] = useState<Zone[] | null>(null)
  const timer = useRef(0)

  const closeAssist = useCallback(() => setAssist(null), [])
  const later = useCallback((ms: number, run: () => void) => {
    clearTimeout(timer.current)
    timer.current = window.setTimeout(run, ms)
  }, [])

  const snapping = useMemo<Snapping>(
    () => ({
      preview: setPreview,
      bar: setBar,
      snap(id, snap) {
        dispatch({ type: 'snap', id, snap })
        setAssist(snap === 'max' ? null : layoutOf(snap).zones)
      },
      layout(id, index, zone) {
        clearTimeout(timer.current)
        setFlyout(null)
        dispatch({ type: 'snap', id, snap: zone, split: layouts[index].split })
        setAssist(layouts[index].zones)
      },
      hover(id, button) {
        if (!button) return later(250, () => setFlyout(null))
        later(350, () => {
          const area = button.closest('.desktop')!.getBoundingClientRect()
          const at = button.getBoundingClientRect()
          const x = Math.max(4, Math.min(at.left - area.left + at.width / 2 - flyoutWidth / 2, area.width - flyoutWidth - 4))
          setFlyout({ id, x, y: at.bottom - area.top + 4 })
        })
      },
    }),
    [dispatch, later],
  )

  // Sem parte livre ou sem outra janela, não há o que sugerir.
  useEffect(() => {
    if (!assist) return
    const { free, candidates } = assistOptions(windows, assist)
    if (!free.length || !candidates.length) setAssist(null)
  }, [assist, windows])

  useEffect(() => {
    if (!assist) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAssist(null)
    const onPointer = (e: PointerEvent) => !(e.target as Element).closest('.assist') && setAssist(null)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer, true)
    }
  }, [assist])

  // A janela do quadro pode fechar por atalho enquanto ele está aberto.
  useEffect(() => {
    if (flyout && !windows.some((w) => w.id === flyout.id && !w.minimized)) setFlyout(null)
  }, [flyout, windows])

  const flyoutEvents = {
    onPointerEnter: () => clearTimeout(timer.current),
    onPointerLeave: () => later(250, () => setFlyout(null)),
  }

  return { preview, bar, flyout, assist, snapping, closeAssist, flyoutEvents }
}
