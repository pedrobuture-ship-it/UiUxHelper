import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import Table from '@cloudscape-design/components/table'
import { useState } from 'react'
import { Points, Section, Segmented, Table as Rows } from '../../page'
import type { PageDoc } from '../../types'

type Phase = 'loading' | 'ready' | 'refreshing' | 'failed'

const phases = [
  ['loading', 'Carregando'],
  ['ready', 'Pronto'],
  ['refreshing', 'Atualizando'],
  ['failed', 'Falhou'],
] as [Phase, string][]

const queues = [
  { name: 'pedidos', waiting: 42 },
  { name: 'faturas', waiting: 7 },
  { name: 'avisos', waiting: 0 },
]

function Page() {
  const [phase, setPhase] = useState<Phase>('loading')

  return (
    <>
      <p>
        <b>Carregar</b> é trazer os dados pela primeira vez; <b>atualizar</b> é renovar o que já está na tela. Ao
        atualizar, os dados continuam visíveis e utilizáveis.
      </p>

      <Section title="Numa tabela">
        <Segmented label="Momento" value={phase} options={phases} onChange={setPhase} />
        <div className="demo">
          <div className="cs-full">
            <Table
              loading={phase === 'loading'}
              loadingText="Carregando filas"
              skeleton={{ totalRows: 3 }}
              items={phase === 'loading' ? [] : queues}
              columnDefinitions={[
                { id: 'name', header: 'Fila', cell: (q) => q.name },
                { id: 'waiting', header: 'Na espera', cell: (q) => q.waiting },
              ]}
              header={
                <Header
                  variant="h2"
                  actions={
                    <SpaceBetween direction="horizontal" size="xs" alignItems="center">
                      <span aria-live="polite">
                        {phase === 'failed' ? (
                          <StatusIndicator type="warning">A atualização falhou</StatusIndicator>
                        ) : phase === 'loading' ? null : (
                          <Box variant="small">Última atualização: 14:29</Box>
                        )}
                      </span>
                      <Button iconName="refresh" ariaLabel="Atualizar filas" loading={phase === 'refreshing'} loadingText="Atualizando filas" onClick={() => setPhase('refreshing')} />
                    </SpaceBetween>
                  }
                >
                  Filas
                </Header>
              }
            />
          </div>
        </div>
      </Section>

      <Section title="Qual indicador">
        <Rows
          head={['Situação', 'Use']}
          rows={[
            ['Primeiras linhas de uma tabela', 'esqueleto, que guarda o desenho das colunas'],
            ['Espera de 1 a 10 segundos, sem previsão', 'Spinner'],
            ['10 segundos ou mais, com avanço conhecido', 'Progress bar'],
            ['Atualização lenta', 'indicador pendente, com a explicação num balão'],
            ['Atualização que falhou, no todo ou em parte', 'indicador de atenção, com o que fazer'],
          ]}
        />
      </Section>

      <Section title="Atualização">
        <Points
          items={[
            'Manual: um botão no cabeçalho, com o horário da última atualização.',
            'Automática: em intervalos fixos, quando o dado precisa estar sempre em dia.',
            'Um campo com opções que mudam pode ter o botão ao lado.',
            'Não espalhe botões de atualizar: só quando renovar uma parte é uma ação de verdade.',
            'Mensagem de carregamento vai sem artigo e sem ponto final.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/loading-and-refreshing/' }

export default page
