import { useState } from 'react'
import { Points, Range, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const corners = { none: '0', sm: '4px', md: '8px', lg: '16px', pill: '999em' }
const widths = { none: 0, sm: 1, md: 2, lg: 4 }

function Page() {
  const [corner, setCorner] = useState<keyof typeof corners>('md')
  const [width, setWidth] = useState<keyof typeof widths>('sm')
  const [style, setStyle] = useState<'solid' | 'dashed'>('solid')
  const [opacity, setOpacity] = useState(100)

  return (
    <>
      <p>
        <b>Superfície</b> é a forma que contém outros elementos, a base de todo componente. Dá para mudar cor, borda, canto,
        sombra e transparência.
      </p>

      <Section title="Monte uma superfície">
        <Segmented label="Canto" value={corner} options={Object.keys(corners) as (keyof typeof corners)[]} onChange={setCorner} />
        <Segmented label="Borda" value={width} options={Object.keys(widths) as (keyof typeof widths)[]} onChange={setWidth} />
        <Segmented label="Traço" value={style} options={['solid', 'dashed']} onChange={setStyle} />
        <Range label="Opacidade" value={opacity} min={16} max={100} step={1} unit="%" onChange={setOpacity} />
        <div style={{ width: 220, height: 90, borderRadius: corners[corner], border: `${widths[width]}px ${style} #888`, background: '#1351b4', opacity: opacity / 100 }} />
        <Snippet
          code={[
            `border-radius: var(--surface-rounder-${corner});`,
            `border: var(--surface-width-${width}) ${style} var(--gray-40);`,
          ].join('\n')}
        />
      </Section>

      <Section title="Opacidades">
        <Table
          head={['Variável', 'Valor']}
          rows={[
            [<code>--surface-opacity-xs</code>, '0,16'],
            [<code>--surface-opacity-sm</code>, '0,30'],
            [<code>--surface-opacity-md</code>, '0,45'],
            [<code>--surface-opacity-lg</code>, '0,65'],
            [<code>--surface-opacity-xl</code>, '0,85'],
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Points items={['Confira o contraste entre a superfície e o que vai dentro.', 'Borda separa; se o fundo já separa, ela é dispensável.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/superficie' }

export default page
