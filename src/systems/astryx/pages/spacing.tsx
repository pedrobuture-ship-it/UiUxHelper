import { HStack, VStack } from '@astryxdesign/core/Stack'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { names, tokens } from '../tokens'

const steps = [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10] as const

function Page() {
  const [step, setStep] = useState(4)
  const gap = steps[step]

  return (
    <>
      <p>
        A unidade é de 4px, escrita em rem (0,25rem): o espaço cresce junto com o tamanho de fonte do navegador. Os
        componentes de leiaute recebem o passo da escala na propriedade <code>gap</code>.
      </p>

      <Section title="Escala">
        <Table
          head={['Token', 'Vale', 'Tamanho']}
          rows={names('--spacing-').map((n) => [<code>{n}</code>, `${tokens[n]} (${parseFloat(tokens[n]) * 16}px)`, <span style={{ display: 'block', height: 10, width: `var(${n})`, background: 'var(--color-accent)', borderRadius: 2 }} />])}
        />
      </Section>

      <Section title="Passo no HStack">
        <Range label="gap" value={step} min={0} max={steps.length - 1} onChange={setStep} unit="º passo" />
        <p>
          gap={'{'}
          {gap}
          {'}'} = {gap * 4}px
        </p>
        <HStack gap={gap}>
          {['A', 'B', 'C', 'D'].map((c) => (
            <div key={c} className="ax-demo" style={{ minWidth: 48 }}>
              {c}
            </div>
          ))}
        </HStack>
      </Section>

      <Section title="Ritmo">
        <p>O agrupamento vem do contraste entre espaço curto e largo, não de um valor repetido.</p>
        <VStack gap={6}>
          {['Retenção', 'Exportação'].map((t) => (
            <VStack gap={1} key={t}>
              <b>{t}</b>
              <span style={{ color: 'var(--color-text-secondary)' }}>Passo 1 dentro do grupo, passo 6 entre grupos.</span>
            </VStack>
          ))}
        </VStack>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'O contêiner é dono do preenchimento; os filhos zeram as margens.',
            'Uma mesma linha de alinhamento por região: o texto encosta nela, o fundo de destaque pode passar.',
            'Passos 0,5 a 2 dentro de um item; 4 a 8 entre seções.',
            'Nada de pixel solto por dentro: pixel fica para larguras estruturais.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/spacing' }

export default page
