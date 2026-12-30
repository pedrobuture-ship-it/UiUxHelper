import { useEffect, type ReactNode } from 'react'

/** O site navega pelo endereço (#/…): um link de demonstração clicado não pode trocar a tela. */
export function NoNavigation({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
      {children}
    </div>
  )
}

/** O Guide desenha direto no <body>, fora do quadro, e não aceita outro destino: os pedaços recebem o tema aqui. */
export function useThemedGuide(open: boolean, mode: string) {
  useEffect(() => {
    if (!open) return
    const paint = () =>
      document.querySelectorAll('body > [class*="t-guide"], body .t-guide__popup').forEach((el) => {
        if (!el.classList.contains('tdf')) el.classList.add('tdf')
        el.setAttribute('theme-mode', mode)
      })
    const observer = new MutationObserver(paint)
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] })
    paint()
    return () => observer.disconnect()
  }, [open, mode])
}
