import { useState } from 'react'
import { Copy, Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { kebab, themeNames, value } from '../tokens'

const groups: Record<string, string[]> = {
  Fundo: ['background', 'layer01', 'layer02', 'field01'],
  Texto: ['textPrimary', 'textSecondary', 'textPlaceholder', 'textError'],
  Borda: ['borderSubtle00', 'borderStrong01', 'borderInteractive', 'focus'],
  Apoio: ['supportError', 'supportSuccess', 'supportWarning', 'supportInfo'],
}

function Page() {
  const [group, setGroup] = useState('Fundo')
  return (
    <>
      <p>
        Um <b>token</b> é um nome que diz o <b>papel</b> de um valor. O <b>tema</b> decide qual valor o papel tem. O
        nome é o mesmo nos quatro temas, então a tela muda de tema sem mudar o código.
      </p>

      <Section title="Vocabulário">
        <Table
          head={['Termo', 'O que é', 'Exemplo']}
          rows={[
            ['Token', 'O nome, ligado a um papel.', <code>$text-primary</code>],
            ['Papel', 'Onde e para que se usa. Não muda entre temas.', 'Texto principal'],
            ['Valor', 'A cor ou medida de fato.', <code>{value('white', 'textPrimary')}</code>],
            ['Tema', 'O conjunto de valores.', 'white, g10, g90, g100'],
          ]}
        />
      </Section>

      <Section title="O mesmo nome nos quatro temas">
        <p>Clique num valor para copiar a variável CSS.</p>
        <Segmented label="Grupo" value={group} options={Object.keys(groups)} onChange={setGroup} />
        <Table
          head={['Token', ...themeNames]}
          rows={groups[group].map((token) => [
            <code>${kebab(token)}</code>,
            ...themeNames.map((theme) => (
              <Copy key={theme} text={`var(--cds-${kebab(token)})`} className="bar">
                <span style={{ width: 14, height: 14, background: value(theme, token), border: '1px solid var(--cds-border-strong-01)' }} />
                <code>{value(theme, token)}</code>
              </Copy>
            )),
          ])}
        />
      </Section>

      <Section title="Como se lê um nome">
        <p>
          A primeira parte diz o que recebe a cor (<code>background</code>, <code>text</code>, <code>border</code>); a
          segunda, o papel (<code>primary</code>, <code>subtle</code>); no fim pode vir o estado (<code>hover</code>,{' '}
          <code>active</code>, <code>selected</code>) ou o nível da camada (<code>01</code>, <code>02</code>).
        </p>
        <Snippet code={`// Sass\n.cartao {\n  background: theme.$layer-01;\n  color: theme.$text-primary;\n  padding: spacing.$spacing-05;\n}\n\n/* CSS puro */\n.cartao {\n  background: var(--cds-layer-01);\n  color: var(--cds-text-primary);\n}`} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Há tokens de cor, espaçamento, tipografia e movimento.',
            'Token de um componente (como os de botão ou tag) só vale para aquele componente.',
            'Para criar um tema de marca, troque os valores; os nomes ficam.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/themes' }
export default page
