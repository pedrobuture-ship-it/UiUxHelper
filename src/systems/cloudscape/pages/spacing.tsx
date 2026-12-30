import { useState } from 'react'
import { Copy, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { jsName, token } from '../tokens'

const steps = ['xxxs', 'xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl', 'xxxl']

function Page() {
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable')

  return (
    <>
      <p>
        O espaço segue uma <b>base de 4px</b>. A grade é “suave”: serve para manter o ritmo vertical, sem prender o texto a uma
        linha de base.
      </p>

      <Section title="Escala">
        <p>Os tokens “scaled” encolhem no modo compacto; os “static” não mudam. Clique para copiar o nome.</p>
        <Segmented label="Densidade" value={density} options={[['comfortable', 'Confortável'], ['compact', 'Compacta']]} onChange={setDensity} />
        {steps.map((s) => {
          const name = `space-scaled-${s}`
          return (
            <Copy key={s} text={jsName(name)} className="bar">
              <code style={{ width: 130 }}>{name}</code>
              <span style={{ width: token(name, density), height: 14, background: token('color-background-button-primary-default') }} />
              <code>{token(name, density)}</code>
            </Copy>
          )
        })}
      </Section>

      <Section title="Onde aplicar">
        <Points
          items={[
            'Dentro dos componentes o espaço já vem pronto: cuide do espaço entre eles.',
            'Menos espaço aproxima o que se relaciona; mais espaço separa.',
            'Use Space between, Grid e Column layout em vez de margens à mão.',
            'Em componentes próprios, use os mesmos tokens.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/spacing/' }

export default page
