import { useState } from 'react'
import { Copy, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { jsName, token, tokenNames } from '../tokens'

const groups = { Cor: 'color-', Espaço: 'space-', Cantos: 'border-radius-', Letra: 'font-', Movimento: 'motion-' }
type Group = keyof typeof groups

const code = `// JavaScript
import * as awsui from '@cloudscape-design/design-tokens'
const style = { color: awsui.colorTextBodyDefault }

// Sass
@use '@cloudscape-design/design-tokens' as awsui;
.aviso { padding: awsui.$space-scaled-m; }`

function Page({ dark }: { dark: boolean }) {
  const [group, setGroup] = useState<Group>('Cor')
  const [query, setQuery] = useState('')
  const found = tokenNames.filter((n) => n.startsWith(groups[group]) && n.includes(query.trim().toLowerCase()))
  const mode = group === 'Cor' ? (dark ? 'dark' : 'light') : group === 'Movimento' ? 'default' : 'comfortable'

  return (
    <>
      <p>
        Um token é uma <b>decisão de desenho com nome</b>: em vez de um valor fixo, o código usa a chave, e o valor pode mudar
        com o modo, a densidade ou o tema sem tocar no código.
      </p>

      <Section title="O nome">
        <p>A ordem vai do geral ao específico: categoria, tipo, item, variação e estado.</p>
        <Table
          head={['Parte', 'Em color-background-button-primary-default']}
          rows={[
            ['Categoria', 'color'],
            ['Tipo', 'background'],
            ['Item', 'button'],
            ['Variação', 'primary'],
            ['Estado', 'default'],
          ]}
        />
      </Section>

      <Section title="Como usar">
        <Snippet code={code} />
      </Section>

      <Section title="Os tokens do pacote">
        <Segmented label="Grupo" value={group} options={Object.keys(groups) as Group[]} onChange={setGroup} />
        <label className="control">
          Filtrar pelo nome
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="background, button…" />
        </label>
        <p>
          {found.length} tokens{found.length > 30 ? '; aparecem os 30 primeiros' : ''}. Clique para copiar o nome em JavaScript.
        </p>
        <Table
          head={['Token', `Valor (${group === 'Cor' ? (dark ? 'escuro' : 'claro') : group === 'Movimento' ? 'ligado' : 'confortável'})`]}
          rows={found.slice(0, 30).map((name) => [
            <Copy text={jsName(name)}>
              <code>{name}</code>
            </Copy>,
            <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
              {group === 'Cor' && <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 4, border: '1px solid #8886', background: token(name, mode) }} />}
              <code>{token(name, mode)}</code>
            </span>,
          ])}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/design-tokens/' }

export default page
