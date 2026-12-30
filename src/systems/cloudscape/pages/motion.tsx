import Toggle from '@cloudscape-design/components/toggle'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { token } from '../tokens'

const speeds = ['responsive', 'expressive', 'complex'] as const
type Speed = (typeof speeds)[number]

const code = `import { disableMotion } from '@cloudscape-design/global-styles'

disableMotion(true)`

function Page() {
  const [speed, setSpeed] = useState<Speed>('responsive')
  const [on, setOn] = useState(false)
  const [off, setOff] = useState(false)
  const duration = token(`motion-duration-${speed}`, off ? 'disabled' : 'default')
  const easing = token(`motion-easing-${speed === 'complex' ? 'expressive' : speed}`, 'default')

  return (
    <>
      <p>
        O movimento ajuda a entender o que mudou e chama atenção <b>sem tirar o foco da tarefa</b>. Deve ser intencional,
        focado e agradável.
      </p>

      <Section title="Experimente">
        <Segmented label="Duração" value={speed} options={[...speeds]} onChange={setSpeed} />
        <Toggle checked={off} onChange={({ detail }) => setOff(detail.checked)}>
          Desligar movimento
        </Toggle>
        <div className="demo">
          <button type="button" className="copy" onClick={() => setOn(!on)}>
            Mover
          </button>
          <div style={{ marginTop: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                background: token('color-background-button-primary-default'),
                transform: on ? 'translateX(200px)' : 'none',
                transition: `transform ${duration} ${easing}`,
              }}
            />
          </div>
        </div>
        <p>
          <code>{duration}</code> · <code>{easing}</code>
        </p>
      </Section>

      <Section title="Três formas">
        <Cards
          items={[
            { title: 'Escala', text: 'O elemento cresce para chamar o olhar, como o modal ao abrir.' },
            { title: 'Esmaecer', text: 'Mostrar e esconder com suavidade.' },
            { title: 'Deslizar', text: 'Painéis entram pelo lado de onde foram chamados.' },
          ]}
        />
      </Section>

      <Section title="Tokens">
        <Table
          head={['Token', 'Valor']}
          rows={speeds.map((s) => [<code>motion-duration-{s}</code>, token(`motion-duration-${s}`, 'default')]).concat(
            ['responsive', 'sticky', 'expressive'].map((e) => [<code>motion-easing-{e}</code>, token(`motion-easing-${e}`, 'default')]),
          )}
        />
      </Section>

      <Section title="Reduzir movimento">
        <p>Quem prefere menos animação precisa ser atendido; há uma função para desligar tudo.</p>
        <Snippet code={code} />
        <Points items={['Não anime o que não comunica nada.', 'A informação não pode depender de ver a animação.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/motion/' }

export default page
