import type { ReactNode } from 'react'

/** O site navega pelo endereço (#/…): um link de demonstração clicado não pode trocar a tela. */
export function NoNavigation({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
      {children}
    </div>
  )
}
