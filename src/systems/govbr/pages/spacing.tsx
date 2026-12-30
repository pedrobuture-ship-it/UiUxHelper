import { useState } from 'react'
import { Cards, Copy, Points, Range, Section } from '../../page'
import type { PageDoc } from '../../types'

const steps = [
  ['half', 4], ['base', 8], ['baseh', 12], ['2x', 16], ['2xh', 20], ['3x', 24], ['3xh', 28], ['4x', 32], ['5x', 40], ['6x', 48], ['7x', 56], ['8x', 64], ['10x', 80],
] as const

function Page() {
  const [gap, setGap] = useState(16)

  return (
    <>
      <p>
        O espaço organiza: <b>perto</b> o que tem relação, <b>longe</b> o que não tem. A base é 8px, com degraus
        intermediários terminados em <code>h</code>.
      </p>

      <Section title="Escala">
        <div className="stack" style={{ gap: 2 }}>
          {steps.map(([name, px]) => (
            <Copy key={name} text={`var(--spacing-scale-${name})`} className="bar">
              <code style={{ width: 70 }}>{name}</code>
              <code style={{ width: 44 }}>{px}px</code>
              <span style={{ width: px, height: 10, background: 'var(--colorBrandBackground)', borderRadius: 2 }} />
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Proximidade">
        <Range label="Espaço entre os grupos" value={gap} min={0} max={48} step={8} unit="px" onChange={setGap} />
        <div style={{ display: 'flex', flexDirection: 'column', gap }}>
          {['Dados pessoais', 'Endereço'].map((group) => (
            <div key={group} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <strong>{group}</strong>
              <span>Primeira informação do grupo</span>
              <span>Segunda informação do grupo</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Dois tipos">
        <Cards
          items={[
            { title: 'Interno (padding)', text: 'Respiro entre a borda da superfície e o conteúdo.' },
            { title: 'Externo (margin)', text: 'Distância entre um elemento e os vizinhos.' },
          ]}
        />
        <Points items={['As medidas usam box-sizing: border-box: a largura inclui o padding e a borda.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/espacamento' }

export default page
