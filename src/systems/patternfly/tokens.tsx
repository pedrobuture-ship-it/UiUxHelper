// Valores dos tokens lidos do CSS do próprio pacote, dentro do quadro: acompanham o tema claro ou escuro.
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Copy, Table } from '../page'

/** `nomes` vêm sem o prefixo `--pf-t--`. */
export function useTokens(names: readonly string[], dark: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<Record<string, string>>({})
  const key = names.join()

  useLayoutEffect(() => {
    const style = getComputedStyle(ref.current!)
    setValues(Object.fromEntries(key.split(',').map((n) => [n, style.getPropertyValue(`--pf-t--${n}`).trim()])))
  }, [key, dark])

  return [ref, values] as const
}

const cssVar = (name: string) => `var(--pf-t--${name})`

/** Tabela de tokens: nome (copia o `var()`), valor atual, amostra opcional e uso. */
export function Tokens({ dark, rows, sample }: { dark: boolean; rows: [name: string, use: ReactNode][]; sample?: (css: string, name: string) => ReactNode }) {
  const [ref, values] = useTokens(rows.map(([name]) => name), dark)
  return (
    <div ref={ref}>
      <Table
        head={['Token', 'Valor', ...(sample ? ['Amostra'] : []), 'Uso']}
        rows={rows.map(([name, use]) => [
          <Copy text={cssVar(name)} className="bar">
            <code>{name}</code>
          </Copy>,
          <code data-token={name}>{values[name]}</code>,
          ...(sample ? [sample(cssVar(name), name)] : []),
          use,
        ])}
      />
    </div>
  )
}

/** Amostras de cor. */
export function Swatches({ dark, items }: { dark: boolean; items: [name: string, label: string][] }) {
  const [ref, values] = useTokens(items.map(([name]) => name), dark)
  return (
    <div className="colors" ref={ref}>
      {items.map(([name, label]) => (
        <Copy key={name} text={cssVar(name)} className="color">
          <span style={{ background: cssVar(name) }} />
          <b>{label}</b>
          <code data-token={name}>{values[name]}</code>
        </Copy>
      ))}
    </div>
  )
}
