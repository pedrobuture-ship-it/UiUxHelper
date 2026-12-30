import { useStyletron } from 'baseui'
import { useState } from 'react'
import { Points, Range, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const list = <T,>(v: T | T[]) => (Array.isArray(v) ? v : [v])

function Page() {
  const [, theme] = useStyletron()
  const [width, setWidth] = useState(720)
  const { breakpoints, grid } = theme
  const sizes = [['Pequena', breakpoints.small], ['Média', breakpoints.medium], ['Grande', breakpoints.large]] as const
  const index = width >= breakpoints.large ? 2 : width >= breakpoints.medium ? 1 : 0
  const columns = list(grid.columns)[index]
  const gutter = list(grid.gutters)[index]
  const margin = list(grid.margins)[index]
  const scale = 100 / 1440

  return (
    <>
      <p>
        A grade muda em três larguras. Quase toda prop de layout aceita uma <b>lista</b>, com um valor para cada uma.
      </p>

      <Section title="Arraste a largura">
        <Range label="Tela" value={width} min={320} max={1440} step={8} unit="px" onChange={setWidth} />
        <p>
          <b>{sizes[index][0]}</b>: {columns} colunas, vão de {gutter}px, margem de {margin}px.
        </p>
        <div style={{ width: `${width * scale}%`, minWidth: 120, height: 120, border: '1px solid var(--colorNeutralStroke1)', borderRadius: 8, padding: `8px ${(margin / width) * 100}%`, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: `${Math.max(2, gutter / 6)}px` }}>
          {Array.from({ length: columns }, (_, i) => (
            <span key={i} style={{ background: 'var(--colorBrandBackground)', opacity: 0.35, borderRadius: 2 }} />
          ))}
        </div>
      </Section>

      <Section title="Valores">
        <Table
          head={['Tela', 'A partir de', 'Colunas', 'Vão', 'Margem']}
          rows={sizes.map(([name, from], i) => [name, `${from}px`, String(list(grid.columns)[i]), `${list(grid.gutters)[i]}px`, `${list(grid.margins)[i]}px`])}
        />
        <p>A grade fixa para de crescer em {grid.maxWidth}px.</p>
      </Section>

      <Section title="Um valor por tela">
        <Snippet
          code={`import { Cell, Grid } from 'baseui/layout-grid'

<Grid>
  <Cell span={[4, 8, 9]}>Conteúdo</Cell>
  <Cell span={[4, 8, 3]}>Lateral</Cell>
</Grid>`}
        />
        <p>
          No seu CSS, use <code>{'theme.mediaQuery.medium'}</code> como chave do estilo.
        </p>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Desenhe do pequeno para o grande.',
            'Um span maior que o número de colunas encolhe sozinho.',
            'Evite grade dentro de grade: costuma ser sinal de layout complicado demais.',
            'As larguras são as do navegador, e não as do bloco onde a grade está.',
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/layout-grid/' }
export default doc
