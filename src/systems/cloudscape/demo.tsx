import type { CSSProperties, ReactNode } from 'react'
import FormField from '@cloudscape-design/components/form-field'
import type { Values } from '../types'
import { fieldProps } from './kit'

/** O site navega pelo endereço (#/…): um link de demonstração clicado não pode trocar a tela. */
export function NoNavigation({ children, className = 'cs-wide', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
      {children}
    </div>
  )
}

/** Campo do preview, dentro de um FormField com os controles comuns. */
export function Field({ values, children }: { values: Values; children: ReactNode }) {
  return (
    <div className="cs-field">
      <FormField {...fieldProps(values)}>{children}</FormField>
    </div>
  )
}
