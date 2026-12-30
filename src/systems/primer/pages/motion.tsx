import { Button, Spinner } from '@primer/react'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const durations = [['micro', '100ms', 'Hover, foco, troca de cor'], ['short', '200ms', 'Abrir, fechar, alternar'], ['medium', '300ms', 'Entrar e sair da tela'], ['long', '500ms', 'Sequências grandes, com parcimônia']]

const easings = [['enter', 'Desacelera: o que chega'], ['exit', 'Acelera: o que sai'], ['move', 'Suave nas duas pontas: o que muda de lugar'], ['hover', 'Microinterações'], ['linear', 'Constante: progresso']]

function Lane({ token, note, on, duration, easing }: { token: string; note: string; on: boolean; duration: string; easing: string }) {
  return (
    <div className="lane">
      <Copy text={`var(--${token})`} className="bar">
        <code>{token.replace(/motion-(duration|easing)-/, '')}</code>
        <small>{note}</small>
      </Copy>
      <div>
        <i style={{ left: on ? 'calc(100% - 14px)' : 0, transition: `left ${duration} ${easing}` }} />
      </div>
    </div>
  )
}

function Page() {
  const [on, setOn] = useState(false)
  const [motion, setMotion] = useState<'sim' | 'não'>('sim')
  const time = (value: string) => (motion === 'sim' ? value : '0ms')

  return (
    <>
      <p>
        Movimento pode orientar, mas também distrai, enjoa e até causa crises. A primeira pergunta é se ele é mesmo
        preciso; se for, que seja <b>discreto</b> e controlável.
      </p>

      <Section title="Durações">
        <div className="row">
          <Button onClick={() => setOn(!on)}>Animar</Button>
        </div>
        <Segmented label="Movimento" value={motion} options={[['sim', 'Com animação'], ['não', 'Reduzido']]} onChange={setMotion} />
        <div className="stack">
          {durations.map(([name, ms, use]) => (
            <Lane key={name} token={`motion-duration-${name}`} note={ms} on={on} duration={time(`var(--motion-duration-${name})`)} easing="var(--motion-easing-move)" />
          ))}
        </div>
        <Table head={['Duração', 'Para']} rows={durations.map(([name, , use]) => [<code>{name}</code>, use])} />
      </Section>

      <Section title="Curvas">
        <div className="stack">
          {easings.map(([name, use]) => (
            <Lane key={name} token={`motion-easing-${name}`} note="" on={on} duration={time('900ms')} easing={`var(--motion-easing-${name})`} />
          ))}
        </div>
        <Table head={['Curva', 'Como se move']} rows={easings.map(([name, use]) => [<code>{name}</code>, use])} />
      </Section>

      <Section title="Transições prontas">
        <Table
          head={['Token', 'Para']}
          rows={[
            [<code>--motion-transition-hover</code>, 'Hover de botões e links'],
            [<code>--motion-transition-stateChange</code>, 'Alternar, expandir'],
            [<code>--motion-transition-enter</code>, 'Diálogos, menus, dicas entrando'],
            [<code>--motion-transition-exit</code>, 'Os mesmos saindo'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'O que se mexe por mais de cinco segundos não começa sozinho ou tem como pausar.',
            'Animação curta de destaque para sozinha e fica parada.',
            'Nunca pisque mais de três vezes por segundo.',
            'Respeite prefers-reduced-motion, no CSS e no JavaScript.',
            'Animação que informa precisa de uma alternativa.',
          ]}
        />
        <div className="row">
          <Spinner size="small" srText="Exemplo de movimento contínuo" />
          <span>Progresso pode girar enquanto houver trabalho.</span>
        </div>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/accessibility/design-guidance/motion-and-animation/' } satisfies PageDoc
