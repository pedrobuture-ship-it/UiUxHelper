import type { ReactNode } from 'react'
import license from '../../LICENSE?raw'
import notice from '../../NOTICE.md?raw'
import { licensesUrl } from '../desktop/About'

/** `**negrito**` e `código`; é o que o NOTICE.md usa dentro das linhas. */
const inline = (text: string): ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part.startsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : part,
  )

const cells = (line: string) => line.split('|').slice(1, -1).map((cell) => cell.trim())

/** Só o necessário para o NOTICE.md: títulos, parágrafos e tabela, separados por linha em branco. */
function block(text: string, key: number) {
  const heading = /^(#+) (.*)/.exec(text)
  if (heading) return heading[1].length === 1 ? <h2 key={key}>{heading[2]}</h2> : <h3 key={key}>{heading[2]}</h3>
  if (!text.startsWith('|')) return <p key={key}>{inline(text.replace(/\n/g, ' '))}</p>
  const [head, , ...rows] = text.split('\n').map(cells)
  return (
    <div className="table-scroll" key={key}>
      <table>
        <thead>
          <tr>{head.map((cell) => <th key={cell}>{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{inline(cell)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const paragraphs = (text: string) => text.trim().split(/\n{2,}/)

export function Licenses() {
  const [title, ...terms] = paragraphs(license)
  return (
    <article className="licenses">
      {paragraphs(notice).map(block)}
      <h3>Licença deste projeto</h3>
      <div className="license-text" lang="en">
        <strong>{title}</strong>
        {terms.map((term) => <p key={term}>{term.replace(/\n/g, ' ')}</p>)}
      </div>
      <p>
        <a href={licensesUrl} target="_blank" rel="noreferrer">
          Texto completo das licenças de terceiros ↗
        </a>
      </p>
    </article>
  )
}

export const LicensesIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M4 1.5h5.500L13 5v9.500H4zM9 2v3.500h4M6 8h5M6 10.500h5" />
  </svg>
)
