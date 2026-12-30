import { useState, type ReactNode } from 'react'

interface Example {
  caption: string
  node: ReactNode
}

interface Props {
  intro: ReactNode
  sections?: { title: string; good: Example; bad: Example }[]
  tips?: string[]
  /** Código do componente, para os que não vêm de uma biblioteca. */
  source?: { name: string; code: string }
}

function Card({ good, caption, node }: Example & { good: boolean }) {
  return (
    <figure className={`example ${good ? 'good' : 'bad'}`}>
      <strong>{good ? '✓ Certo' : '✗ Evite'}</strong>
      <div className="example-box">{node}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function Source({ name, code }: { name: string; code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <section className="source code">
      <header>
        <strong>{name}</strong>
        <span />
        <button type="button" onClick={() => navigator.clipboard.writeText(code).then(() => setCopied(true))}>
          {copied ? 'Copiado ✓' : 'Copiar'}
        </button>
      </header>
      <pre>
        <code>{code}</code>
      </pre>
    </section>
  )
}

/** Um exemplo certo ao lado de um errado. */
export function Compare({ good, bad }: { good: Example; bad: Example }) {
  return (
    <div className="examples">
      <Card good {...good} />
      <Card good={false} {...bad} />
    </div>
  )
}

/** Conteúdo da aba "Quando usar", igual para todos os componentes. */
export function Usage({ intro, sections = [], tips = [], source }: Props) {
  return (
    <div className="usage">
      <p>{intro}</p>
      {sections.map((s) => (
        <section key={s.title}>
          <h3>{s.title}</h3>
          <Compare good={s.good} bad={s.bad} />
        </section>
      ))}
      {tips.length > 0 && (
        <section>
          <h3>Dicas</h3>
          <ul>
            {tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}
      {source && <Source {...source} />}
    </div>
  )
}
