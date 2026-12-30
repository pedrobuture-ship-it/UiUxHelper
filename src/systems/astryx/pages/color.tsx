import { useState } from 'react'
import { Copy, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { side, tokens } from '../tokens'

const families = {
  Superfícies: ['--color-background-body', '--color-background-surface', '--color-background-card', '--color-background-popover', '--color-background-muted', '--color-background-inverted'],
  Texto: ['--color-text-primary', '--color-text-secondary', '--color-text-disabled', '--color-text-accent'],
  Destaque: ['--color-accent', '--color-accent-muted', '--color-on-accent', '--color-neutral', '--color-overlay-hover', '--color-overlay-pressed'],
  Bordas: ['--color-border', '--color-border-emphasized', '--color-border-control'],
  Estado: ['--color-info', '--color-info-muted', '--color-success', '--color-success-muted', '--color-warning', '--color-warning-muted', '--color-error', '--color-error-muted'],
  Matizes: ['blue', 'cyan', 'teal', 'green', 'yellow', 'orange', 'red', 'pink', 'purple', 'gray'].map((h) => `--color-background-${h}`),
  Gráficos: ['blue', 'orange', 'purple', 'green', 'pink', 'cyan', 'red', 'teal', 'brown', 'indigo'].map((h) => `--color-data-categorical-${h}`),
}
type Family = keyof typeof families

function Page({ dark }: { dark: boolean }) {
  const [family, setFamily] = useState<Family>('Superfícies')

  return (
    <>
      <p>
        As cores são nomeadas pela função, não pelo tom. Cada token se adapta sozinho ao claro e ao escuro, e o tema troca
        os valores sem a aplicação mudar. No Neutral, o destaque é o próprio preto (ou branco, no escuro): a cor fica
        reservada para estado e categoria.
      </p>

      <Section title="Hierarquia de superfícies">
        <p>Cada nível fica visualmente acima do anterior.</p>
        <div style={{ background: 'var(--color-background-body)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-container)' }}>
          body
          <div style={{ background: 'var(--color-background-surface)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-container)' }}>
            surface
            <div style={{ background: 'var(--color-background-card)', border: '1px solid var(--color-border)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-container)' }}>
              card
              <div style={{ background: 'var(--color-background-popover)', boxShadow: 'var(--shadow-med)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-element)' }}>popover</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Tokens">
        <p>Clique para copiar o nome da variável.</p>
        <Segmented label="Família" value={family} options={Object.keys(families) as Family[]} onChange={setFamily} />
        <div className="colors">
          {families[family].map((name) => (
            <Copy key={name} text={`var(${name})`} className="color">
              <span style={{ background: `var(${name})` }} />
              <b>{name.replace('--color-', '')}</b>
              <code>{side(tokens[name], dark)}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Regras">
        <Table
          head={['Faça', 'Evite']}
          rows={[
            ['Use o token que descreve a função', 'Valor hexadecimal no código'],
            ['Cores de estado só com o sentido delas', 'Misturar destaque e estado no mesmo contexto'],
            ['--color-on-accent sobre fundo de destaque', 'Usar --color-on-accent em outro fundo'],
            ['Avaliar texto junto com o fundo, nos dois modos', 'Passar informação só pela cor'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/color' }

export default page
