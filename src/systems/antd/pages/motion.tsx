import { Button, theme } from 'antd'
import { useState } from 'react'
import { Cards, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const durations = ['motionDurationFast', 'motionDurationMid', 'motionDurationSlow'] as const
const easings = ['motionEaseOut', 'motionEaseInOut', 'motionEaseOutBack', 'motionEaseOutCirc', 'motionEaseInOutCirc', 'motionEaseInBack', 'motionEaseOutQuint', 'motionEaseInQuint'] as const
type Duration = (typeof durations)[number]
type Easing = (typeof easings)[number]

function Page() {
  const { token } = theme.useToken()
  const [duration, setDuration] = useState<Duration>('motionDurationSlow')
  const [easing, setEasing] = useState<Easing>('motionEaseInOut')
  const [there, setThere] = useState(false)

  return (
    <>
      <p>
        O movimento serve para tornar a interação <b>natural</b>, mostrar hierarquia e responder. Antes de animar, duas
        perguntas: é necessário? roda sem engasgar?
      </p>

      <Section title="Três princípios">
        <Cards
          items={[
            { title: 'Natural', text: 'Inspirado nas leis físicas, para parecer esperado.' },
            { title: 'Eficiente', text: 'O mais curto que ainda cumpre o papel. Sumir pede menos atenção que aparecer.' },
            { title: 'Contido', text: 'Com motivo. Exagero irrita.' },
          ]}
        />
      </Section>

      <Section title="Experimente">
        <Segmented<Duration> label="Duração" value={duration} options={durations.map((d) => [d, token[d]])} onChange={setDuration} />
        <Segmented<Easing> label="Curva" value={easing} options={easings.map((e) => [e, e.replace('motionEase', '')])} onChange={setEasing} />
        <Button onClick={() => setThere(!there)}>Mover</Button>
        <div style={{ position: 'relative', height: 56, marginTop: 8 }}>
          <div
            style={{
              position: 'absolute', top: 8, left: there ? 'calc(100% - 40px)' : 0, width: 40, height: 40,
              background: token.colorPrimary, borderRadius: token.borderRadius, transition: `left ${token[duration]} ${token[easing]}`,
            }}
          />
        </div>
      </Section>

      <Section title="Tokens">
        <Table head={['Token', 'Valor']} rows={[...durations, ...easings].map((n) => [<code>{n}</code>, <code>{token[n]}</code>])} />
        <p>Para desligar as animações dos componentes:</p>
        <Snippet code={`<ConfigProvider theme={{ token: { motion: false } }}>`} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/motion' }

export default page
