import { Button, Switch } from '@patternfly/react-core'
import { useState } from 'react'
import { Cards, Copy, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { useTokens } from '../tokens'

const durations = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'].map((s) => `global--motion--duration--${s}`)
const curves = ['default', 'accelerate', 'decelerate'].map((s) => `global--motion--timing-function--${s}`)
const uses = ['fade', 'slide-in', 'slide-out', 'icon'].flatMap((u) => ['short', 'default', 'long'].map((s) => `global--motion--duration--${u}--${s}`))

function Page({ dark }: { dark: boolean }) {
  const [on, setOn] = useState(false)
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [ref, values] = useTokens([...durations, ...curves, ...uses], dark)

  const lane = (name: string, duration: string, curve: string, showValue = true) => (
    <div key={name} className="lane">
      <Copy text={`var(--pf-t--${name})`} className="bar">
        <code>{name.split('--').pop()}</code>
        {showValue && <code data-token={name}>{values[name]}</code>}
      </Copy>
      <div>
        <i style={{ left: on ? 'calc(100% - 14px)' : '0px', transition: still ? 'none' : `left ${duration} ${curve}` }} />
      </div>
    </div>
  )

  return (
    <div ref={ref}>
      <p>
        Movimento serve para orientar: mostra de onde algo veio, o que mudou e que o sistema está trabalhando. É sempre{' '}
        <b>opcional</b> e respeita quem pediu menos animação.
      </p>
      <Switch id="pf-still" label="Sem animação" isChecked={still} onChange={(_, v) => setStill(v)} />

      <Section title="Duração">
        <Button variant="secondary" onClick={() => setOn((v) => !v)}>Reproduzir</Button>
        <div className="stack" style={{ gap: 2 }}>
          {durations.map((n) => lane(n, `var(--pf-t--${n})`, 'var(--pf-t--global--motion--timing-function--default)'))}
        </div>
      </Section>

      <Section title="Aceleração">
        <Button variant="secondary" onClick={() => setOn((v) => !v)}>Comparar</Button>
        <div className="stack" style={{ gap: 2 }}>
          {curves.map((n) => lane(n, '1s', `var(--pf-t--${n})`, false))}
        </div>
        <Table head={['Curva', 'Valor']} rows={curves.map((n) => [n.split('--').pop(), <code data-token={n}>{values[n]}</code>])} />
      </Section>

      <Section title="Duração por uso">
        <Table
          head={['Uso', 'Curta', 'Padrão', 'Longa']}
          rows={[['fade', 'Surgir e sumir'], ['slide-in', 'Entrar deslizando'], ['slide-out', 'Sair deslizando'], ['icon', 'Ícones']].map(([u, label]) => [
            label,
            ...['short', 'default', 'long'].map((s) => <code data-token={`global--motion--duration--${u}--${s}`}>{values[`global--motion--duration--${u}--${s}`]}</code>),
          ])}
        />
      </Section>

      <Section title="Tipos de animação">
        <Cards
          items={[
            { title: 'Entrada de contêiner', text: 'Gavetas, diálogos e avisos chegam mostrando a relação com o que você fez.' },
            { title: 'Expansão', text: 'O conteúdo revelado surge e desliza de leve; ao fechar, o inverso.' },
            { title: 'Retorno', text: 'Resposta a passar o mouse, clicar, errar a validação ou a uma mudança do sistema.' },
            { title: 'Progresso', text: 'Mostra que há um processo em andamento.' },
          ]}
        />
      </Section>

      <Section title="Padrões prontos">
        <Table
          head={['Padrão', 'O que faz', 'Com menos movimento']}
          rows={[
            ['Onda no botão', 'A cor de clique se espalha do centro (não em links de texto).', '—'],
            ['Tremor de erro', 'O campo e o texto de ajuda balançam ao mostrar o erro.', 'O texto apenas aparece.'],
            ['Surgir e deslizar', 'A seção aberta aparece deslizando.', 'Só aparece.'],
          ]}
        />
      </Section>

      <Section title="No código">
        <p>
          Algumas animações são opcionais, para não quebrar quem já usa: ligam-se com <code>hasAnimations</code> no
          componente ou com o <code>AnimationsProvider</code> em volta de tudo.
        </p>
        <Snippet code={`import { AnimationsProvider } from '@patternfly/react-core'\n\n<AnimationsProvider config={{ hasAnimations: true }}>\n  <App />\n</AnimationsProvider>`} />
        <Points items={['Use os tokens de movimento nas suas animações.', 'Teste com prefers-reduced-motion ligado.', 'Muitos giradores ao mesmo tempo pesam no navegador.']} />
      </Section>
    </div>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/motion' }

export default page
