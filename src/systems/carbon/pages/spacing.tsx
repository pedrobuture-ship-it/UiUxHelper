import * as layout from '@carbon/layout'
import { useState } from 'react'
import { Copy, Points, Range, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const steps = Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(2, '0'))
const size = (step: string) => (layout as unknown as Record<string, string>)[`spacing${step}`]

function Page() {
  const [inside, setInside] = useState(3)
  const [between, setBetween] = useState(6)
  const px = (i: number) => size(steps[i - 1])

  return (
    <>
      <p>
        Espaço vazio é parte do desenho: aproxima o que se relaciona e separa o resto. A escala usa múltiplos de 2, 4 e
        8, e cada degrau tem um token.
      </p>

      <Section title="A escala">
        <p>Clique para copiar o token.</p>
        <div className="stack" style={{ gap: 2 }}>
          {steps.map((s) => (
            <Copy key={s} text={`$spacing-${s}`} className="bar">
              <code>spacing-{s}</code>
              <code>{parseFloat(size(s)) * 16}px</code>
              <span style={{ width: size(s) }} />
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Proximidade">
        <p>Iguale os dois espaços e veja os grupos sumirem.</p>
        <div className="options">
          <Range label="Dentro do grupo (degrau)" value={inside} min={1} max={9} onChange={setInside} />
          <Range label="Entre grupos (degrau)" value={between} min={1} max={9} onChange={setBetween} />
        </div>
        <div className="demo stack" style={{ gap: px(between) }}>
          {[['Plano', 'Pro'], ['Cobrança', 'Mensal'], ['Próxima fatura', '10 de janeiro']].map(([title, text]) => (
            <div key={title} className="stack" style={{ gap: px(inside) }}>
              <small style={{ color: 'var(--cds-text-secondary)' }}>{title}</small>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Hierarquia">
        <Compare
          good={{
            caption: 'O título tem ar acima e fica perto do que anuncia.',
            node: (
              <div className="stack" style={{ gap: size('02') }}>
                <span>Texto anterior.</span>
                <b style={{ marginTop: size('06') }}>Entrega</b>
                <span>Rua das Flores, 10</span>
              </div>
            ),
          }}
          bad={{
            caption: 'Tudo à mesma distância: o título não pertence a ninguém.',
            node: (
              <div className="stack" style={{ gap: size('04') }}>
                <span>Texto anterior.</span>
                <b>Entrega</b>
                <span>Rua das Flores, 10</span>
              </div>
            ),
          }}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Evite valores fora da escala.',
            'Os tokens não mudam com a tela; o que se pode é trocar de degrau num ponto de quebra.',
            'Deixe o espaçamento com o pai: o componente Stack dispensa margens nos filhos.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/spacing' }
export default page
