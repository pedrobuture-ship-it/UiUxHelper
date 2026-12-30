import { useRef, useState } from 'react'
import { Button, Guide, type GuideProps } from 'tdesign-react'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { useThemedGuide } from '../demo'

function Page({ dark }: { dark: boolean }) {
  const [current, setCurrent] = useState(-1)
  const search = useRef<HTMLSpanElement>(null)
  const create = useRef<HTMLSpanElement>(null)
  useThemedGuide(current >= 0, dark ? 'dark' : 'light')

  const popupProps = { attach: () => document.body }
  const steps: GuideProps['steps'] = [
    { element: () => search.current as HTMLElement, title: 'Busque aqui', body: 'Encontre um projeto pelo nome.', placement: 'bottom', popupProps },
    { element: () => create.current as HTMLElement, title: 'Crie o primeiro', body: 'Comece um projeto em um clique.', placement: 'bottom', popupProps },
  ]
  const close = () => setCurrent(-1)

  return (
    <>
      <p>
        Onboarding é <b>ajudar quem chega a começar</b>. No TDesign, o componente para isso é o Guide, que destaca partes da
        tela uma a uma.
      </p>

      <Section title="Três usos">
        <Cards
          items={[
            { title: 'Primeiro acesso', text: 'Apresentar as funções principais, o fluxo e o arranjo da tela.' },
            { title: 'Novidade', text: 'Mostrar o que mudou, para baixar o custo de aprender.' },
            { title: 'Tarefa', text: 'Acompanhar passo a passo um cadastro, um pedido ou uma configuração.' },
          ]}
        />
      </Section>

      <Section title="Experimente">
        <div className="row">
          <span ref={search}>
            <Button variant="outline" theme="default">
              Buscar
            </Button>
          </span>
          <span ref={create}>
            <Button>Novo projeto</Button>
          </span>
        </div>
        <Button variant="text" onClick={() => setCurrent(0)}>
          Iniciar o passeio
        </Button>
        <Guide current={current} steps={steps} onChange={(next) => setCurrent(next)} onSkip={close} onFinish={close} />
      </Section>

      <Section title="Regras do guia">
        <Points
          items={[
            'Texto curto, com o que importa; uma ideia por passo.',
            'No máximo 5 passos.',
            'Sempre dá para pular, num botão fácil de achar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/guide' }

export default page
