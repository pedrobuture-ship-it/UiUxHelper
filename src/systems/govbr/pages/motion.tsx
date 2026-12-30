import { BrButton, BrSwitch } from '@govbr-ds/react-components'
import { useState } from 'react'
import { Cards, Copy, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const durations = [['very-fast', '0.1s'], ['fast', '0.3s'], ['moderate', '0.5s'], ['slow', '0.8s'], ['very-slow', '1s']] as const

const curves = [
  ['ease', 'cubic-bezier(0.25, 0.1, 0.25, 1)'],
  ['ease-in', 'cubic-bezier(0.42, 0, 1, 1)'],
  ['ease-out', 'cubic-bezier(0, 0, 0.58, 1)'],
  ['ease-in-out', 'cubic-bezier(0.42, 0, 0.58, 1)'],
  ['ease-linear', 'cubic-bezier(0, 0, 1, 1)'],
] as const

function Page() {
  const [on, setOn] = useState(false)
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const dot = (time: string, curve: string) => ({ left: on ? 'calc(100% - 14px)' : '0px', transition: still ? 'none' : `left ${time} ${curve}` })

  return (
    <>
      <p>
        Animação precisa ter motivo: guiar o olhar ou mostrar o que mudou. Pense em <b>transição</b> (o que muda),{' '}
        <b>aceleração</b> e <b>tempo</b>, e em quantas vezes a pessoa verá aquilo.
      </p>
      <BrSwitch label="Sem animação" checked={still} onChange={setStill} />

      <Section title="Duração">
        <BrButton secondary size="small" onClick={() => setOn((v) => !v)}>
          Reproduzir
        </BrButton>
        <div className="stack" style={{ gap: 2 }}>
          {durations.map(([name, value]) => (
            <div key={name} className="lane">
              <Copy text={`var(--duration-${name})`} className="bar">
                <code>{name}</code>
                <code>{value}</code>
              </Copy>
              <div>
                <i style={dot(value, curves[0][1])} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Aceleração">
        <BrButton secondary size="small" onClick={() => setOn((v) => !v)}>
          Comparar
        </BrButton>
        <div className="stack" style={{ gap: 2 }}>
          {curves.map(([name, value]) => (
            <div key={name} className="lane">
              <Copy text={`var(--animation-${name})`} className="bar">
                <code>{name}</code>
              </Copy>
              <div>
                <i style={dot('1s', value)} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tipos de transição">
        <Cards
          items={[
            { title: 'Opacidade e cor', text: 'Aparecer, sumir, chamar atenção para uma mudança de estado.' },
            { title: 'Escala e deslize', text: 'Realçar um elemento ou levá-lo de um ponto a outro.' },
            { title: 'Elevação', text: 'A sombra muda para indicar que subiu ou desceu de nível.' },
            { title: 'Rotação, canto e forma', text: 'Transformar um elemento mostrando que é o mesmo.' },
          ]}
        />
        <Points items={['Não misture muitos tipos de transição na mesma cena.', 'Respeite o pedido de menos movimento do sistema.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/movimento' }

export default page
