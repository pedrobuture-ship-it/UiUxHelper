import { Button, Link, ProgressBar } from '@fluentui/react-components'
import { useState } from 'react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const steps = [
  ['Cadastre o primeiro cliente', 'Leva menos de um minuto.'],
  ['Registre o equipamento', 'Uma foto já ajuda.'],
  ['Envie o orçamento', 'O cliente recebe na hora.'],
]

function Wizard() {
  const [step, setStep] = useState(0)
  const done = step >= steps.length
  return (
    <div className="demo stack" style={{ gap: 10 }}>
      <small>{done ? 'Tudo pronto' : `Passo ${step + 1} de ${steps.length}`}</small>
      <ProgressBar value={step / steps.length} aria-label="Progresso" />
      <strong>{done ? 'Você já pode trabalhar' : steps[step][0]}</strong>
      <span>{done ? 'Dá para rever este guia na ajuda.' : steps[step][1]}</span>
      <div className="row">
        {done ? (
          <Button onClick={() => setStep(0)}>Rever</Button>
        ) : (
          <>
            <Button appearance="primary" onClick={() => setStep(step + 1)}>
              Continuar
            </Button>
            <Button appearance="subtle" onClick={() => setStep(steps.length)}>
              Pular
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

const ref = (id: string, name: string) => <Link href={`#/fluent/${id}`}>{name}</Link>

function Page() {
  return (
    <>
      <p>
        Onboarding não é uma tela única: são vários momentos de ensino, quando a pessoa está pronta — no primeiro uso,
        num recurso relacionado ou depois de uma atualização.
      </p>

      <Section title="Princípios">
        <Cards
          items={[
            { title: 'Relevante', text: 'Aparece dentro da tarefa a que se refere, sem atrasar.' },
            { title: 'Sem distrair', text: 'Não bloqueia o que a pessoa veio fazer.' },
            { title: 'Opcional', text: 'Dá para sair, e para voltar depois.' },
            { title: 'Focado no benefício', text: 'Diz logo o que se ganha.' },
            { title: 'Coerente', text: 'Usa os componentes padrão do Fluent.' },
          ]}
        />
      </Section>

      <Section title="Cenários">
        <Table
          head={['Objetivo', 'O que fazer', 'Componentes']}
          rows={[
            ['Dar boas-vindas', 'Uma vez só, curto, com um ou dois pontos.', <>{ref('dialog', 'Dialog')}, {ref('messagebar', 'Message bar')}</>],
            ['Orientar', 'Mostrar o recurso no lugar onde ele está.', <>{ref('teachingpopover', 'Teaching popover')}</>],
            ['Avisar mudança', 'Explicar o que há de novo e o que muda.', <>{ref('teachingpopover', 'Teaching popover')}, {ref('toast', 'Toast')}</>],
            ['Explicar', 'Nunca deixar a pessoa travada; bons lugares são os estados vazios.', <>{ref('tooltip', 'Tooltip')}, {ref('popover', 'Popover')}</>],
            ['Levar à ação', 'Quando é preciso configurar antes: um assistente em passos.', <>{ref('carousel', 'Carousel')}, {ref('drawer', 'Drawer')}, {ref('stepper', 'Stepper (extra)')}</>],
          ]}
        />
      </Section>

      <Section title="Um assistente curto">
        <p>Mostra quanto falta, pede uma coisa por vez e deixa pular.</p>
        <Wizard />
      </Section>

      <Section title="Texto">
        <Compare
          good={{ caption: 'Completa a frase “Eu quero…”.', node: <Button appearance="primary">Convidar a equipe</Button> }}
          bad={{ caption: 'Não diz o que vai acontecer.', node: <Button appearance="primary">OK</Button> }}
        />
        <Points
          items={[
            'Verbos fortes, voz ativa, e o texto onde ele é necessário.',
            'Prefira “Precisa de ajuda?” a “Travou?”.',
            'Diga o que vem e quanto demora (“São 3 passos rápidos”) e cumpra.',
            'Muito texto sem interação é o que menos ensina.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/onboarding' }
export default page
