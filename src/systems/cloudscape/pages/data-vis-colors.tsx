import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Swatches } from '../swatches'

const status = ['critical', 'high', 'medium', 'low', 'positive', 'info', 'neutral'].map((s) => `color-charts-status-${s}`)
const thresholds = ['negative', 'positive', 'info', 'neutral'].map((s) => `color-charts-threshold-${s}`)

function Page({ dark }: { dark: boolean }) {
  const [count, setCount] = useState(5)

  return (
    <>
      <p>
        Em gráficos, a cor tem <b>propósito</b>: mostrar estado e gravidade, ou só distinguir séries. São paletas diferentes.
      </p>

      <Section title="Estado e gravidade">
        <p>Acompanha os indicadores de estado. Não é preciso usar os sete valores.</p>
        <Swatches names={status} dark={dark} />
        <Table
          head={['Token', 'Representa']}
          rows={[
            [<code>critical</code>, 'Gravidade crítica'],
            [<code>high</code>, 'Gravidade alta ou erro'],
            [<code>medium</code>, 'Gravidade média'],
            [<code>low</code>, 'Atenção ou gravidade baixa'],
            [<code>positive</code>, 'Sucesso ou em execução'],
            [<code>info</code>, 'Em andamento ou informação'],
            [<code>neutral</code>, 'Pendente ou sem impacto'],
          ]}
        />
      </Section>

      <Section title="Categorias">
        <p>
          Para dados sem ordem nem cor própria. São 50 valores, de 5 matizes, em ordem alternada para que vizinhos se
          distingam; use na sequência.
        </p>
        <Range label="Quantas séries" value={count} min={1} max={50} onChange={setCount} />
        <Swatches names={Array.from({ length: count }, (_, i) => `color-charts-palette-categorical-${i + 1}`)} dark={dark} />
      </Section>

      <Section title="Linhas de limite">
        <Swatches names={thresholds} dark={dark} />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Junte legenda e rótulos: a cor não pode ser a única pista.',
            'Mantenha a mesma cor para a mesma coisa entre gráficos.',
            'Quanto mais séries, mais difícil distinguir; agrupe o excesso.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/data-vis-colors/' }

export default page
