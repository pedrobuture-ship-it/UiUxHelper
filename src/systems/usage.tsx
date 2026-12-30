import type { ReactNode } from 'react'

interface Example {
  caption: string
  node: ReactNode
}

interface Props {
  intro: ReactNode
  sections?: { title: string; good: Example; bad: Example }[]
  tips?: string[]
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

/** Conteúdo da aba "Quando usar", igual para todos os componentes. */
export function Usage({ intro, sections = [], tips = [] }: Props) {
  return (
    <div className="usage">
      <p>{intro}</p>
      {sections.map((s) => (
        <section key={s.title}>
          <h3>{s.title}</h3>
          <div className="examples">
            <Card good {...s.good} />
            <Card good={false} {...s.bad} />
          </div>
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
    </div>
  )
}
