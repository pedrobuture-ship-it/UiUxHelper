import { useStyletron } from 'baseui'
import { Button } from 'baseui/button'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const durations = ['timing100', 'timing200', 'timing300', 'timing500', 'timing700', 'timing1000'] as const
const curves = [
  ['easeDecelerate', 'desacelera', 'Chega rápido e pousa: o que entra na tela'],
  ['easeAccelerate', 'acelera', 'Parte devagar e some: o que sai'],
  ['easeAccelerateDecelerate', 'as duas', 'Suave nas pontas: o que muda de lugar'],
  ['linearCurve', 'constante', 'Ritmo igual: espera e progresso'],
] as const

function Lane({ copy, name, note, on, transition }: { copy: string; name: string; note: string; on: boolean; transition: string }) {
  return (
    <div className="lane">
      <Copy text={copy} className="bar">
        <code>{name}</code>
        <small>{note}</small>
      </Copy>
      <div>
        <i style={{ left: on ? 'calc(100% - 14px)' : 0, transition: `left ${transition}` }} />
      </div>
    </div>
  )
}

function Page() {
  const [, theme] = useStyletron()
  const [on, setOn] = useState(false)
  const [motion, setMotion] = useState<'sim' | 'não'>('sim')
  const { animation } = theme
  const time = (value: string) => (motion === 'sim' ? value : '0ms')

  return (
    <>
      <p>
        O movimento mostra de onde algo veio e para onde foi. O tema traz as <b>durações</b> e as <b>curvas</b>, e os
        componentes usam as mesmas.
      </p>

      <Section title="Durações">
        <div className="row">
          <Button size="compact" onClick={() => setOn(!on)}>
            Animar
          </Button>
        </div>
        <Segmented label="Movimento" value={motion} options={[['sim', 'Com animação'], ['não', 'Reduzido']]} onChange={setMotion} />
        <div className="stack">
          {durations.map((name) => (
            <Lane key={name} copy={`theme.animation.${name}`} name={name} note={animation[name]} on={on} transition={`${time(animation[name])} ${animation.easeDecelerate}`} />
          ))}
        </div>
        <p>O número do nome é o tempo em milissegundos, de timing0 a timing7000.</p>
      </Section>

      <Section title="Curvas">
        <div className="stack">
          {curves.map(([name, short]) => (
            <Lane key={name} copy={`theme.animation.${name}`} name={short} note="" on={on} transition={`${time('900ms')} ${animation[name]}`} />
          ))}
        </div>
        <Table head={['Token', 'Como se move']} rows={curves.map(([name, , use]) => [<code>{name}</code>, use])} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Quanto menor o movimento, mais curto: 100 a 200 ms em botões, 300 a 500 ms em gavetas e diálogos.',
            'Sair pode ser mais rápido do que entrar.',
            'Respeite quem pede menos movimento no sistema, com prefers-reduced-motion.',
            <>Modal e Drawer aceitam <code>animate={'{false}'}</code>.</>,
          ]}
        />
        <p>A biblioteca publica os valores, mas não um guia de uso: as faixas acima são recomendações nossas.</p>
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/theming/' }
export default doc
