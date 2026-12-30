import type { CSSProperties, ReactNode } from 'react'

/** O site navega pelo endereço (#/…): um link de demonstração clicado não pode trocar a tela. */
export function NoNavigation({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
      {children}
    </div>
  )
}

/** Bloco neutro para os exemplos de leiaute. */
export const Block = ({ children, style }: { children?: ReactNode; style?: CSSProperties }) => (
  <div className="ptf-block" style={style}>
    {children}
  </div>
)
