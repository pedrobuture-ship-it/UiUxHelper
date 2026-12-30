import { Input, webDarkTheme, webLightTheme, type Theme } from '@fluentui/react-components'
import { SearchRegular } from '@fluentui/react-icons'
import { useState } from 'react'
import { Cards, Copy, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'

const names = Object.keys(webLightTheme) as (keyof Theme)[]

const groups = {
  Todos: '',
  Cor: 'color',
  Fonte: 'font|lineHeight',
  Espaço: 'spacing',
  Canto: 'borderRadius',
  Traço: 'strokeWidth',
  Sombra: 'shadow',
  Movimento: 'duration|curve',
}

const LIMIT = 40

function Value({ value }: { value: unknown }) {
  const text = String(value)
  return (
    <>
      {/^(#|rgb|transparent)/.test(text) && <i className="chip" style={{ background: text }} />}
      <code>{text}</code>
    </>
  )
}

function Page() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<keyof typeof groups>('Todos')
  const found = names.filter((n) => (!groups[group] || new RegExp(`^(${groups[group]})`).test(n)) && n.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <>
      <p>
        Tokens são valores guardados com nome, para cor, fonte, espaço, elevação e movimento. Em vez de escrever um
        hexadecimal ou um número de pixels, você usa o nome, e design e código passam a falar a mesma língua.
      </p>

      <Section title="Duas camadas">
        <Cards
          items={[
            { title: 'Global', text: 'O valor puro, sem depender de contexto: um hexadecimal, um tamanho, uma duração.' },
            { title: 'Alias', text: 'Dá significado ao valor. O nome diz a função, e um único alias pode juntar vários valores, como numa sombra.' },
          ]}
        />
      </Section>

      <Section title="Temas">
        <p>
          Trocar o tema troca os valores, e os nomes continuam. Assim o mesmo código atende claro, escuro, alto
          contraste e marcas próprias, mantendo o contraste.
        </p>
        <Snippet
          code={`import { makeStyles, tokens } from '@fluentui/react-components'

const useStyles = makeStyles({
  card: {
    backgroundColor: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: tokens.shadow4,
  },
})`}
        />
      </Section>

      <Section title={`Todos os tokens do tema web (${names.length})`}>
        <Input contentBefore={<SearchRegular />} placeholder="Filtrar pelo nome" aria-label="Filtrar tokens" value={query} onChange={(_, d) => setQuery(d.value)} />
        <Segmented label="Grupo" value={group} options={Object.keys(groups) as (keyof typeof groups)[]} onChange={setGroup} />
        <p role="status">
          {found.length} {found.length === 1 ? 'token' : 'tokens'}
          {found.length > LIMIT && `, mostrando ${LIMIT}. Filtre para ver os outros`}.
        </p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Token (clique para copiar)</th>
                <th>Claro</th>
                <th>Escuro</th>
              </tr>
            </thead>
            <tbody>
              {found.slice(0, LIMIT).map((name) => (
                <tr key={name}>
                  <td>
                    <Copy text={`tokens.${name}`} className="bar">
                      <code>{name}</code>
                    </Copy>
                  </td>
                  <td>
                    <Value value={webLightTheme[name]} />
                  </td>
                  <td>
                    <Value value={webDarkTheme[name]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/design-tokens' }
export default page
