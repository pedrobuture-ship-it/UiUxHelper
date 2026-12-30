import { Button } from '@primer/react'
import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const sizes = [2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 64, 80]
const controls = [['xsmall', 24], ['small', 28], ['medium', 32], ['large', 40], ['xlarge', 48]] as const

function Bar({ token, width, note }: { token: string; width: string; note: string }) {
  return (
    <div className="lane">
      <Copy text={`var(--${token})`} className="bar">
        <code>{token}</code>
        <small>{note}</small>
      </Copy>
      <div>
        <i style={{ width, borderRadius: 3 }} />
      </div>
    </div>
  )
}

function Page() {
  return (
    <>
      <p>
        Os espaços seguem uma escala em <b>múltiplos de 2 e 4 pixels</b>, escrita em rem. Os controles e o empilhamento
        têm tokens próprios, construídos sobre ela.
      </p>

      <Section title="Escala base">
        <p>Clique para copiar a variável.</p>
        <div className="stack">
          {sizes.map((n) => (
            <Bar key={n} token={`base-size-${n}`} width={`var(--base-size-${n})`} note={`${n}px`} />
          ))}
        </div>
      </Section>

      <Section title="Altura dos controles">
        <Table
          head={['Token', 'Altura', 'Onde se vê']}
          rows={controls.map(([name, px]) => [
            <code>--control-{name}-size</code>,
            `${px}px`,
            name === 'small' || name === 'medium' || name === 'large' ? <Button size={name}>Botão</Button> : <span style={{ display: 'inline-block', width: 64, height: `var(--control-${name}-size)`, background: 'var(--control-bgColor-rest)', border: '1px solid var(--control-borderColor-rest)', borderRadius: 'var(--borderRadius-medium)' }} />,
          ])}
        />
      </Section>

      <Section title="Empilhamento">
        <Table head={['Token', 'Valor']} rows={[[<code>--stack-gap-condensed</code>, '8px'], [<code>--stack-gap-normal</code>, '16px'], [<code>--stack-gap-spacious</code>, '24px']]} />
        <Points items={['Os mesmos três valores existem para --stack-padding.', 'No componente Stack, use a prop gap.']} />
      </Section>

      <Section title="Cantos e bordas">
        <div className="row">
          {['small', 'medium', 'large', 'full'].map((radius) => (
            <Copy key={radius} text={`var(--borderRadius-${radius})`} className="shadow">
              <span style={{ width: 72, height: 44, border: '2px solid var(--borderColor-accent-emphasis)', borderRadius: `var(--borderRadius-${radius})` }} />
              <code>{radius}</code>
            </Copy>
          ))}
        </div>
        <Table head={['Token', 'Espessura']} rows={[[<code>--borderWidth-thin</code>, '1px (padrão)'], [<code>--borderWidth-thick</code>, '2px'], [<code>--borderWidth-thicker</code>, '4px']]} />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/primitives/size/' } satisfies PageDoc
