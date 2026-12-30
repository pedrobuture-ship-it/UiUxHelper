// Blocos das páginas de fundamentos, sem depender de um design system.
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  )
}

export function Points({ items }: { items: ReactNode[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function Cards({ items }: { items: { title: ReactNode; text: ReactNode }[] }) {
  return (
    <div className="cards">
      {items.map((c, i) => (
        <div key={i} className="info">
          <strong>{c.title}</strong>
          <span>{c.text}</span>
        </div>
      ))}
    </div>
  )
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: (T | [T, string])[]; onChange: (v: T) => void }) {
  return (
    <fieldset className="control">
      <legend>{label}</legend>
      <div className="chips">
        {options.map((o) => {
          const [v, text] = Array.isArray(o) ? o : [o, o]
          return (
            <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>
              {text}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Range({ label, value, min, max, step = 1, unit = '', onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <label className="control">
      <span>
        {label}: <output>{value + unit}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  )
}

/** Botão que copia `text` e confirma por um instante. */
export function Copy({ text, children, className, style }: { text: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1200)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <button type="button" className={`copy ${className ?? ''}`} style={style} title={`Copiar ${text}`} onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}>
      {children}
      {copied && <em role="status">Copiado ✓</em>}
    </button>
  )
}

export function Snippet({ code }: { code: string }) {
  return (
    <div className="snippet">
      <pre>
        <code>{code}</code>
      </pre>
      <Copy text={code}>Copiar</Copy>
    </div>
  )
}
