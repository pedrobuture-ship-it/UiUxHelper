import { ProgressBar } from '@astryxdesign/core/ProgressBar'
import { Skeleton } from '@astryxdesign/core/Skeleton'
import { Spinner } from '@astryxdesign/core/Spinner'
import { VStack } from '@astryxdesign/core/Stack'
import { useState } from 'react'
import { Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Kind = 'spinner' | 'skeleton' | 'progressbar'

function Page() {
  const [kind, setKind] = useState<Kind>('skeleton')
  const [value, setValue] = useState(40)

  return (
    <>
      <p>A escolha depende do que se sabe: o formato do conteúdo que vem, ou quanto do trabalho já foi feito.</p>

      <Section title="Qual indicador">
        <Table
          head={['Sabe-se', 'Use']}
          rows={[
            ['O formato do conteúdo', 'Skeleton'],
            ['Nada: duração e formato desconhecidos', 'Spinner'],
            ['Quanto falta', 'ProgressBar com valor'],
            ['Que é uma tarefa longa, sem medida', 'ProgressBar indeterminada'],
            ['Que uma ação do botão está em curso', 'isLoading no próprio Button'],
          ]}
        />
      </Section>

      <Section title="Experimente">
        <Segmented label="Indicador" value={kind} options={['skeleton', 'spinner', 'progressbar']} onChange={setKind} />
        <div style={{ maxWidth: 360 }}>
          {kind === 'spinner' && <Spinner label="Carregando pedidos" />}
          {kind === 'skeleton' && (
            <VStack gap={2}>
              <div aria-busy="true">
                <VStack gap={2}>
                  <Skeleton width="60%" height={20} index={0} />
                  <Skeleton width="100%" height={14} index={1} />
                  <Skeleton width="85%" height={14} index={2} />
                </VStack>
              </div>
            </VStack>
          )}
          {kind === 'progressbar' && (
            <>
              <ProgressBar label="Enviando arquivos" value={value} hasValueLabel />
              <Range label="Progresso" value={value} min={0} max={100} unit="%" onChange={setValue} />
            </>
          )}
        </div>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Um indicador por região; não empilhe spinners nem misture com esqueleto.',
            'Se demorar demais, troque por um erro ou tela vazia.',
            'Marque a região com aria-busy: o esqueleto é escondido do leitor de tela.',
            'Reserve o espaço do conteúdo para a tela não pular.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/components/Skeleton' }

export default page
