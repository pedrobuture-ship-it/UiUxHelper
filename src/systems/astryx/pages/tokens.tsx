import { useState } from 'react'
import { Copy, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { names, side, tokens } from '../tokens'

const groups = {
  Cor: '--color-',
  Espaço: '--spacing-',
  Raio: '--radius-',
  Sombra: '--shadow-',
  Altura: '--size-element-',
  Foco: '--focus-',
  Duração: '--duration-',
  Curva: '--ease-',
  Fonte: '--font-',
  Texto: '--text-',
} as const
type Group = keyof typeof groups

function Page({ dark }: { dark: boolean }) {
  const [group, setGroup] = useState<Group>('Cor')
  const list = names(groups[group])

  return (
    <>
      <p>
        Um token é uma variável CSS com nome de função. O tema define o valor; componentes e aplicação só citam o nome.
        Cores costumam ter dois valores, num <code>light-dark()</code>, escolhidos pelo modo claro ou escuro.
      </p>

      <Section title="Como usar">
        <Snippet
          code={`/* CSS */
.painel {
  background: var(--color-background-surface);
  padding: var(--spacing-4);
  border-radius: var(--radius-container);
}`}
        />
        <Snippet
          code={`// StyleX
import * as stylex from '@stylexjs/stylex';
import {colorVars, spacingVars} from '@astryxdesign/core/theme/tokens.stylex';

const styles = stylex.create({
  painel: {
    backgroundColor: colorVars['--color-background-surface'],
    padding: spacingVars['--spacing-4'],
  },
});`}
        />
      </Section>

      <Section title="Valores do tema Neutral">
        <p>
          Lidos do pacote ({Object.keys(tokens).length} tokens). Clique num nome para copiar. A coluna mostra o modo{' '}
          {dark ? 'escuro' : 'claro'}.
        </p>
        <Segmented label="Grupo" value={group} options={Object.keys(groups) as Group[]} onChange={setGroup} />
        <Table
          head={['Token', 'Vale']}
          rows={list.map((name) => {
            const value = side(tokens[name], dark)
            return [
              <Copy text={`var(${name})`}>
                <code>{name}</code>
              </Copy>,
              <>
                {group === 'Cor' && <i style={{ display: 'inline-block', width: 14, height: 14, marginRight: 6, verticalAlign: 'middle', borderRadius: 4, background: `var(${name})`, border: '1px solid var(--color-border-emphasized)' }} />}
                <code>{value}</code>
              </>,
            ]
          })}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/tokens' }

export default page
