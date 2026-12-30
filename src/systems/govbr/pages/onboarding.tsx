import { BrButton } from '@govbr-ds/react-components'
import { useState } from 'react'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const steps = [
  ['Boas-vindas', 'Em um minuto você conhece a nova área de solicitações.'],
  ['Acompanhe', 'Cada pedido mostra em que etapa está.'],
  ['Pronto', 'Você pode rever este guia no menu de ajuda.'],
]

function Demo() {
  const [step, setStep] = useState(0)
  const [title, text] = steps[step] ?? ['', '']
  if (step >= steps.length)
    return (
      <BrButton secondary onClick={() => setStep(0)}>
        Rever apresentação
      </BrButton>
    )
  return (
    <div style={{ maxWidth: 340, border: '1px solid var(--colorNeutralStroke1)', borderRadius: 8, padding: 16 }}>
      <strong>{title}</strong>
      <p>{text}</p>
      <small>
        Passo {step + 1} de {steps.length}
      </small>
      <div className="row">
        <BrButton size="small" onClick={() => setStep(steps.length)}>
          Pular
        </BrButton>
        <BrButton secondary size="small" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Voltar
        </BrButton>
        <BrButton primary size="small" onClick={() => setStep(step + 1)}>
          {step === steps.length - 1 ? 'Concluir' : 'Avançar'}
        </BrButton>
      </div>
    </div>
  )
}

function Page() {
  return (
    <>
      <p>Onboarding guia quem chega, ou quem precisa conhecer uma novidade, num tutorial curto.</p>

      <Section title="Exemplo">
        <Demo />
      </Section>

      <Section title="Dois tipos">
        <Cards
          items={[
            { title: 'Ênfase na interface', text: 'Aponta elementos da tela, um por vez, com Tooltip.' },
            { title: 'Ênfase textual', text: 'Só texto e imagem, para novidades e vantagens.' },
          ]}
        />
      </Section>

      <Section title="Montagem">
        <Points
          items={[
            'Carousel controla avançar, voltar, pular e mostrar o progresso.',
            'Uma película (overlay) escurece o resto e concentra a atenção.',
            'Comece por uma tela de boas-vindas que diga o que vem, para a pessoa decidir se quer ver.',
            'O tom depende do caso: ensinar, divulgar ou explicar tecnicamente.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/design/onboarding' }

export default page
