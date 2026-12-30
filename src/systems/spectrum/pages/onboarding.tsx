import { ActionButton, Button, Content, ContextualHelp, Footer, Heading, Link, TextField } from '@react-spectrum/s2'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

const steps = [
  { title: 'O que você vai fazer', text: 'Em 3 passos, cerca de 2 minutos: recortar uma foto.' },
  { title: 'Escolha a foto', text: 'Use uma sua ou a de exemplo.' },
  { title: 'Ajuste o corte', text: 'Arraste os cantos até enquadrar o assunto.' },
]

function Tour() {
  const [step, setStep] = useState(0)
  const last = step === steps.length - 1
  return (
    <Live className="sp-col">
      <p role="status">
        <b>{steps[step].title}</b> ({step + 1} de {steps.length})
        <br />
        {steps[step].text}
      </p>
      <div className="row">
        <ActionButton isDisabled={step === 0} onPress={() => setStep(step - 1)}>
          Voltar
        </ActionButton>
        <Button variant="accent" onPress={() => setStep(last ? 0 : step + 1)}>
          {last ? 'Fazer outro tutorial' : 'Avançar'}
        </Button>
      </div>
    </Live>
  )
}

function Page() {
  return (
    <>
      <p>
        Onboarding é apresentar algo novo, a quem está chegando ou a quem já usa o produto. Vale a pena quando leva a pessoa depressa ao momento em que percebe o valor, sem atrapalhar o que ela veio
        fazer.
      </p>

      <Section title="Um passo a passo">
        <p>O primeiro passo diz o que se vai aprender, quantos passos são e quanto tempo leva.</p>
        <Tour />
      </Section>

      <Section title="Ajuda no lugar certo">
        <Live>
          <TextField
            label="Sangria"
            description="Margem extra para o corte na gráfica."
            contextualHelp={
              <ContextualHelp variant="info">
                <Heading>O que é sangria</Heading>
                <Content>É a sobra em volta da arte. Explique a ideia e só depois use o nome.</Content>
                <Footer>
                  <Link href="https://spectrum.adobe.com/content/writing-for-onboarding" target="_blank">
                    Guia de onboarding (em inglês)
                  </Link>
                </Footer>
              </ContextualHelp>
            }
          />
        </Live>
      </Section>

      <Section title="Qual recurso usar">
        <Table
          head={['Recurso', 'Para quê']}
          rows={[
            ['Faixa (banner)', 'Levar à sugestão mais importante.'],
            ['Cartão', 'Conteúdo útil ligado à tela, menos urgente.'],
            ['Marca de instrução (coach mark)', 'Mostrar um recurso no próprio lugar. Não há componente React no S2.'],
            ['Tour', 'Mostrar onde as coisas ficam.'],
            ['Tutorial', 'Chegar a um resultado concreto.'],
            ['Tela vazia', 'Dizer como começar.'],
            ['Dica (tooltip) ou ajuda contextual', 'Informação sobre um controle.'],
            ['Janela', 'Uma novidade boa e pequena, ou um conteúdo mais longo.'],
          ]}
        />
      </Section>

      <Section title="Como escrever">
        <Points
          items={[
            'Uma técnica por tutorial, com menos de 10 passos.',
            'Considere o que a pessoa já sabe e por que está ali.',
            'Palavras leves: “experimente”, “veja como”, em vez de “curso” ou “aula”.',
            'Um termo técnico por frase, explicado antes de nomeado.',
            'Fale da ação, não da peça de interface (“aba”, “painel”).',
            'Prefira ensinar dentro do app; se for preciso sair, diga que a pessoa vai para outro lugar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/content/writing-for-onboarding' }

export default page
