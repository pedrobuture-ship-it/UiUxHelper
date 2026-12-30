import type { ReactNode } from 'react'

/** Demonstração dentro de uma página: os estilos do site não valem sobre os componentes (ver spectrum.css). */
export function Live({ children, className = 'row' }: { children: ReactNode; className?: string }) {
  return <div className={`sp-live ${className}`}>{children}</div>
}
