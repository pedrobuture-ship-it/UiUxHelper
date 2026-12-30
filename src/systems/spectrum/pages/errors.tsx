import { Button, Content, Heading, InlineAlert, TextField } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Demo() {
  const [value, setValue] = useState('150')
  const [fixed, setFixed] = useState(false)

  return (
    <Live className="sp-col">
      <TextField
        label="Opacidade (%)"
        value={value}
        onChange={(v) => {
          setValue(v.replace(/\D/g, ''))
          setFixed(false)
        }}
        onBlur={() => {
          if (Number(value) > 100) {
            setValue('100')
            setFixed(true)
          }
        }}
        isInvalid={Number(value) > 100}
        errorMessage="Informe um número de 0 a 100."
        description={fixed ? 'Ajustamos para 100, o valor máximo.' : 'De 0 a 100.'}
      />
    </Live>
  )
}

function Page() {
  return (
    <>
      <p>
        Há erro quando a pessoa espera uma coisa e acontece outra, ou nada. A melhor mensagem é a que não precisa aparecer: antes, previna com validação, pistas visuais e controles desativados, ou deixe o
        sistema resolver sozinho.
      </p>

      <Section title="O sistema corrige">
        <p>O campo começa com um valor acima do limite. Entre nele e saia: o sistema ajusta sozinho.</p>
        <Demo />
      </Section>

      <Section title="Três partes">
        <Cards
          items={[
            { title: '1. O que houve', text: 'O resultado, em linguagem simples, do ponto de vista de quem usa.' },
            { title: '2. Por quê', text: 'A causa, quando ajuda e há espaço.' },
            { title: '3. Como resolver', text: 'O que fazer agora, de preferência com um botão na própria mensagem.' },
          ]}
        />
        <Live className="sp-col">
          <InlineAlert variant="negative">
            <Heading>Não deu para salvar o arquivo</Heading>
            <Content>O servidor demorou a responder. Suas alterações continuam aqui.</Content>
          </InlineAlert>
          <Button variant="secondary">Tentar de novo</Button>
        </Live>
      </Section>

      <Section title="Primeiro a mensagem, depois o componente">
        <p>Escreva o que precisa ser dito e só então escolha onde, pesando a consequência, a complexidade e o que a pessoa pode fazer.</p>
        <Table
          head={['Componente', 'Consequência', 'Complexidade', 'Ação da pessoa']}
          rows={[
            ['Diálogo de alerta', 'Alta', 'Alta', 'Alta: precisa decidir antes de seguir.'],
            ['Faixa de alerta (sem componente React no S2)', 'Baixa', 'Baixa', 'Alta: aviso do sistema, como falta de conexão.'],
            ['Texto de ajuda do campo', 'Baixa', 'Baixa', 'Alta: diz o que digitar.'],
            ['Alerta no corpo (InlineAlert)', 'Qualquer', 'Alta', 'Alta: junta vários problemas de um formulário.'],
            ['Toast', 'Baixa', 'Baixa', 'Baixa: informa e sai do caminho.'],
          ]}
        />
      </Section>

      <Section title="Como escrever">
        <Points
          items={[
            'Não culpe a pessoa, mesmo que o engano tenha sido dela. Foque no que ela pode fazer.',
            'Uma mensagem por caso é melhor que uma genérica para todos.',
            'Sem jargão técnico. Código de erro só se ajudar, e no fim.',
            'Peça desculpas só em caso grave, como perda de dados.',
            'O tom acompanha a gravidade: instrutivo no leve, tranquilizador no susto, de apoio na perda.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/content/writing-for-errors' }

export default page
