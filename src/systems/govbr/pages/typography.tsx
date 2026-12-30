import { useState } from 'react'
import { Copy, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const scale = [
  ['up-06', '41.804px'], ['up-05', '34.832px'], ['up-04', '29.036px'], ['up-03', '24.192px'], ['up-02', '20.16px'], ['up-01', '16.8px'],
  ['base', '14px'], ['down-01', '11.662px'], ['down-02', '9.716px'],
]

const weights = [
  [100, 'thin'], [200, 'extra-light'], [300, 'light'], [400, 'regular'], [500, 'medium'], [600, 'semi-bold'], [700, 'bold'], [800, 'extra-bold'], [900, 'black'],
] as const

function Page() {
  const [weight, setWeight] = useState(400)

  return (
    <>
      <p>
        O padrão usa uma família só, a <b>Rawline</b>, com a Raleway de reserva. Aqui o texto aparece em Raleway, com os
        algarismos alinhados.
      </p>

      <Section title="Escala">
        <p>
          Cada degrau é 1,2 vez o anterior (terça menor), a partir de 14px. Nenhum texto deve ficar fora da escala. Clique
          para copiar.
        </p>
        <div className="stack" style={{ gap: 0 }}>
          {scale.map(([step, size]) => (
            <Copy key={step} text={`var(--font-size-scale-${step})`} className="type">
              <code>
                {step} · {size}
              </code>
              <span style={{ fontSize: size, lineHeight: 1.15, fontWeight: weight }}>Serviço ao cidadão 2026</span>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Pesos">
        <Range label="Peso de exemplo" value={weight} min={300} max={800} step={100} onChange={setWeight} />
        <Table head={['Valor', 'Variável']} rows={weights.map(([value, name]) => [value, <code>--font-weight-{name}</code>])} />
      </Section>

      <Section title="Altura de linha">
        <Table
          head={['Variável', 'Valor']}
          rows={[
            [<code>--font-line-height-low</code>, '1,15: títulos'],
            [<code>--font-line-height-medium</code>, '1,45: texto corrido'],
            [<code>--font-line-height-high</code>, '1,85: texto que pede respiro'],
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Points items={['Marque títulos com h1 a h6 de verdade: leitores de tela dependem disso.', 'Crie hierarquia com tamanho e peso, não com outra fonte.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/tipografia' }

export default page
