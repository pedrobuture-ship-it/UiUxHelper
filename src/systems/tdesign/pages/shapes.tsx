import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

const radii = ['small', 'default', 'medium', 'large', 'extraLarge', 'round', 'circle']

const lines = [
  ['--td-component-stroke', 'Divisórias e contorno de áreas.'],
  ['--td-component-border', 'Bordas de campos e botões.'],
]

function Page({ dark }: { dark: boolean }) {
  const tokens = themes(dark)

  return (
    <>
      <p>
        Cantos pouco arredondados e linhas finas. O raio é um token, então um tema pode deixar tudo mais reto ou mais redondo
        de uma vez.
      </p>

      <Section title="Raios">
        <p>Clique para copiar a variável.</p>
        <div className="icons">
          {radii.map((r) => (
            <Copy key={r} text={`var(--td-radius-${r})`}>
              <span
                style={{
                  width: r === 'round' ? 72 : 48,
                  height: r === 'round' ? 28 : 48,
                  background: 'var(--td-brand-color-light)',
                  border: '1px solid var(--td-brand-color)',
                  borderRadius: `var(--td-radius-${r})`,
                }}
              />
              <code>
                {r} · {resolve(tokens, `--td-radius-${r}`)}
              </code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Linhas">
        <Table
          head={['Variável', 'Vale aqui', 'Uso']}
          rows={lines.map(([name, use]) => [<code>{name}</code>, resolve(tokens, name), use])}
        />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Use o mesmo raio em elementos do mesmo nível.',
            'Nos ícones, o guia pede cantos arredondados só quando ajudam o desenho a significar algo.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/custom-theme' }

export default page
