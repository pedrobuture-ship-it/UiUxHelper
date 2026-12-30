import { Field, ProgressBar, Spinner } from '@fluentui/react-components'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

function Indicator({ seconds }: { seconds: number }) {
  if (seconds < 1) return <span>Sem indicador: é rápido demais para animar.</span>
  if (seconds <= 3) return <Spinner label="Carregando…" />
  return (
    <Field className="wide" validationState="none" label="Enviando arquivo…" validationMessage={`30% concluído, faltam cerca de ${Math.round(seconds * 0.7)} segundos`}>
      <ProgressBar value={0.3} />
    </Field>
  )
}

function Page() {
  const [seconds, setSeconds] = useState(2)

  return (
    <>
      <p>É o que a pessoa vê enquanto espera. Três ideias: comunicar com clareza, fazer parecer rápido e não disputar atenção.</p>

      <Section title="Quanto tempo vai demorar?">
        <Range label="Duração da espera" value={seconds} min={0.5} max={30} step={0.5} unit=" s" onChange={setSeconds} />
        <div className="demo" style={{ minHeight: 90, display: 'grid', placeItems: 'center' }}>
          <Indicator seconds={seconds} />
        </div>
        <Table
          head={['Espera', 'Mostre']}
          rows={[
            ['menos de 1 s', 'nada'],
            ['1 a 3 s', 'Spinner'],
            ['mais de 3 s', 'Progress bar, ou um texto que tranquilize'],
            ['conteúdo sendo montado', 'Skeleton'],
            ['processo longo em segundo plano', 'Toast de progresso, sem prender a pessoa'],
          ]}
        />
      </Section>

      <Section title="Honestidade">
        <Compare
          good={{ caption: 'Um indicador, ligado ao conteúdo, dizendo o que acontece.', node: <Spinner size="tiny" label="Carregando pedidos…" /> }}
          bad={{ caption: 'Vários giros soltos competem entre si.', node: <div className="row"><Spinner size="tiny" /><Spinner size="tiny" /><Spinner size="tiny" /></div> }}
        />
        <Points
          items={[
            'Use progresso real quando der; o indeterminado só para esperas curtas.',
            'Evite tela em branco e carregamento parado.',
            'Mantenha a pessoa na mesma tela.',
            'Sem estimativa possível, algo como “Preparando tudo…”.',
          ]}
        />
      </Section>

      <Section title="Rótulos">
        <Table
          head={['Momento', 'Escreva', 'Evite']}
          rows={[
            ['Em andamento', 'Enviando foto…', 'A foto está sendo enviada…'],
            ['Concluído', 'Arquivo enviado', 'O envio do arquivo foi realizado com sucesso'],
          ]}
        />
        <p>Uma frase curta basta. Na conversa com IA, mostrar que o processo está vivo importa mais que estimar o tempo.</p>
      </Section>

      <Section title="Acessibilidade">
        <p>
          Anuncie o estado com <code>role="status"</code>. O site também recomenda um espaço não quebrável antes das
          reticências, para os leitores de tela lerem o estado corretamente.
        </p>
      </Section>

      <Section title="Só para experiências de IA">
        <Points
          items={[
            'Skeleton com o brilho em degradê do Copilot.',
            'Animação em código Morse, parecida com “digitando”, sem fingir que a IA é uma pessoa.',
            'Ponto pulsante, mais leve, na cadeia de raciocínio.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/wait-ux' }
export default page
