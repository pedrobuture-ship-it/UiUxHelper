import { useEffect, useRef } from 'react'
import { layouts, moveSnap } from './snap'
import type { Dispatch, Win } from './useWindows'

const list: [string, string][] = [
  ['Alt Shift ← →', 'Encaixar à esquerda ou à direita'],
  ['Alt Shift ↑', 'Maximizar; encaixada de lado, vai para o canto de cima'],
  ['Alt Shift ↓', 'Restaurar ou minimizar; de lado, vai para o canto de baixo'],
  ['Alt Shift 1 a 4', 'Dividir: ' + layouts.map((l) => l.label.toLowerCase()).join(', ')],
  ['Alt Shift Enter', 'Maximizar ou restaurar'],
  ['Alt Shift M', 'Minimizar'],
  ['Alt Shift W', 'Fechar a janela'],
  ['Alt Shift Q', 'Próxima janela'],
  ['Alt Shift H', 'Esta lista'],
  ['Ctrl K', 'Lançador e busca'],
]

interface Actions {
  active?: Win
  dispatch: Dispatch
  snap: (id: string, snap: Win['snap']) => void
  layout: (id: string, index: number) => void
  help: () => void
  /** Chamado antes de qualquer atalho, para fechar o que estiver por cima. */
  dismiss: () => void
}

export function useShortcuts(actions: Actions) {
  const latest = useRef(actions)
  latest.current = actions

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) return
      // Quem está digitando pode estar usando a combinação para escrever.
      if ((e.target as HTMLElement).closest?.('input:not([type=checkbox], [type=radio], [type=range]), textarea, select, [contenteditable=true]')) return
      const { active, dispatch, snap, layout, help, dismiss } = latest.current
      // `code` é a tecla física: com Alt e Shift, `key` muda conforme o teclado.
      const digit = /^(?:Digit|Numpad)([1-4])$/.exec(e.code)?.[1]
      let run: (() => void) | undefined
      if (e.code === 'KeyH') run = help
      else if (e.code === 'KeyQ') run = () => dispatch({ type: 'cycle' })
      else if (active) {
        const { id } = active
        if (digit) run = () => layout(id, Number(digit) - 1)
        else if (e.code === 'Enter') run = () => dispatch({ type: 'toggleMax', id })
        else if (e.code === 'KeyM') run = () => dispatch({ type: 'minimize', id })
        else if (e.code === 'KeyW') run = () => dispatch({ type: 'close', id })
        else if (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'ArrowDown') {
          const to = moveSnap(active.snap, e.code)
          run = () => (to === 'minimize' ? dispatch({ type: 'minimize', id }) : snap(id, to))
        }
      }
      if (!run) return
      e.preventDefault()
      dismiss()
      run()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}

export function ShortcutsDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => ref.current?.showModal(), [])
  return (
    <dialog ref={ref} className="shortcuts" aria-labelledby="shortcuts-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div>
        <h2 id="shortcuts-title">Atalhos do teclado</h2>
        <dl>
          {list.map(([keys, what]) => (
            <div key={keys}>
              <dt>
                <kbd>{keys}</kbd>
              </dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
        <button autoFocus onClick={() => ref.current?.close()}>
          Fechar
        </button>
      </div>
    </dialog>
  )
}
