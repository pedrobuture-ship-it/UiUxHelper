import { useState } from 'react'
import { Cards, Copy, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { token, tokenNames } from '../tokens'

const color = /^(rgb|#)/

function Page({ dark }: { dark: boolean }) {
  const theme = dark ? 'dark' : 'light'
  const [query, setQuery] = useState('accent-background')
  const wanted = query.trim().toLowerCase()
  const found = wanted ? tokenNames.filter((n) => n.includes(wanted)) : tokenNames
  const chain = ['accent-content-color-default', 'accent-color-900', 'blue-900']

  return (
    <>
      <p>
        Um <b>token</b> é uma decisão de design com nome e valor. No lugar de “azul rgb(59, 99, 251)”, o produto pede “a cor de texto em destaque”, e o sistema
        entrega o valor certo para o tema e para o aparelho.
      </p>

      <Section title="Três qualidades">
        <Cards
          items={[
            { title: 'Claro', text: 'Escopo, propósito e sentido bem definidos.' },
            { title: 'Sistemático', text: 'Definido e mantido numa estrutura que liga design e desenvolvimento.' },
            { title: 'Fácil de aprender', text: 'Acompanhado de documentação que ajuda a achar e a usar.' },
          ]}
        />
      </Section>

      <Section title="Três níveis">
        <Table
          head={['Nível', 'O que diz', 'Exemplos']}
          rows={[
            ['Primitivo', 'Só o valor, sem intenção de uso. Raramente usado direto.', <code>blue-800, gray-100, corner-radius-75</code>],
            ['Semântico', 'Para que serve. É o que se deve usar.', <code>accent-background-color-default</code>],
            ['De componente', 'Uma decisão de um componente só; o sistema evita quando pode.', <code>tooltip-maximum-width</code>],
          ]}
        />
      </Section>

      <Section title="Um token aponta para outro">
        <p>O nome com intenção aponta para uma cor do sistema, que aponta para o primitivo. Os três valem o mesmo aqui:</p>
        <Table head={['Token', 'Vale neste tema']} rows={chain.map((name) => [<code>{name}</code>, <code>{token(name, theme)}</code>])} />
      </Section>

      <Section title="Procurar nos tokens">
        <p>
          São {tokenNames.length} tokens no pacote <code>@adobe/spectrum-tokens</code>. Os valores abaixo seguem o tema da página e a escala de computador; clique
          no nome para copiar.
        </p>
        <label className="control">
          <span>Trecho do nome (em inglês)</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <p role="status">
          {found.length} {found.length === 1 ? 'token' : 'tokens'}
          {found.length > 25 && ', mostrando os 25 primeiros'}
        </p>
        <Table
          head={['Token', 'Valor']}
          rows={found.slice(0, 25).map((name) => {
            const value = token(name, theme)
            return [
              <Copy text={name}>
                <code>{name}</code>
              </Copy>,
              <code>
                {color.test(value) && <span aria-hidden="true" style={{ display: 'inline-block', width: 10, height: 10, marginRight: 6, background: value, border: '1px solid var(--colorNeutralStroke1)' }} />}
                {value}
              </code>,
            ]
          })}
        />
      </Section>

      <Section title="No React Spectrum">
        <p>
          A macro <code>style()</code> já fala em tokens: <code>backgroundColor: 'layer-1'</code>, <code>marginStart: 8</code>, <code>font: 'body'</code>. Não é
          preciso escrever o valor.
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/design-data/design-tokens' }

export default page
