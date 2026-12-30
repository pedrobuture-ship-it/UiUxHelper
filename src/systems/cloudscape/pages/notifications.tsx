import Alert from '@cloudscape-design/components/alert'
import Flashbar from '@cloudscape-design/components/flashbar'
import ProgressBar from '@cloudscape-design/components/progress-bar'
import Spinner from '@cloudscape-design/components/spinner'
import { useState } from 'react'
import { Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Kind = 'alert' | 'flashbar' | 'spinner' | 'progress'

const kinds = [
  ['alert', 'Alert'],
  ['flashbar', 'Flashbar'],
  ['spinner', 'Spinner'],
  ['progress', 'Progress bar'],
] as [Kind, string][]

function Page() {
  const [kind, setKind] = useState<Kind>('alert')
  const [progress, setProgress] = useState(40)
  const [dismissed, setDismissed] = useState(false)

  return (
    <>
      <p>
        Escolha pela <b>abrangência</b> (um elemento, a página ou o serviço) e pela <b>duração</b> do que está
        acontecendo.
      </p>

      <Section title="Experimente">
        <Segmented
          label="Mensagem"
          value={kind}
          options={kinds}
          onChange={(v) => {
            setKind(v)
            setDismissed(false)
          }}
        />
        {kind === 'progress' && <Range label="Progresso" value={progress} min={0} max={100} step={5} unit="%" onChange={setProgress} />}
        <div className="demo">
          <div className="cs-full">
            {kind === 'alert' && (
              <Alert type="warning" header="A fila não tem destino para mensagens com falha" statusIconAriaLabel="Atenção">
                Configure um destino para não perder mensagens.
              </Alert>
            )}
            {kind === 'flashbar' &&
              (dismissed ? (
                <p>Aviso dispensado. Troque de mensagem para ver de novo.</p>
              ) : (
                <Flashbar
                  items={[
                    {
                      id: 'ok',
                      type: 'success',
                      header: 'Fila criada',
                      content: 'A fila pedidos já pode receber mensagens.',
                      dismissible: true,
                      dismissLabel: 'Dispensar',
                      statusIconAriaLabel: 'Sucesso',
                      onDismiss: () => setDismissed(true),
                    },
                  ]}
                />
              ))}
            {kind === 'spinner' && (
              <p>
                <Spinner /> Enviando mensagem
              </p>
            )}
            {kind === 'progress' && <ProgressBar value={progress} label="Copiando mensagens" />}
          </div>
        </div>
      </Section>

      <Section title="Critérios">
        <Table
          head={['Componente', 'Onde', 'Para quê']}
          rows={[
            ['Alert', 'no contexto da página ou do elemento', 'informar ou pedir uma ação'],
            ['Flashbar', 'no topo da página', 'resultado e andamento de tarefas importantes'],
            ['Spinner', 'no lugar do que carrega', 'de 1 a 10 segundos ou sem previsão'],
            ['Progress bar', 'no lugar da operação', '10 segundos ou mais, com avanço conhecido'],
          ]}
        />
      </Section>

      <Section title="Novidades e prévias">
        <Points
          items={[
            'Flashbar fica para status de tarefas e para o lançamento de um serviço inteiro em beta ou prévia.',
            'Recurso novo se anuncia por um botão com indicador de não lido, um balão junto dele e um painel lateral.',
            'Texto curto, focado no ganho, com link para saber mais.',
            'Não use selos para marcar beta ou prévia.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/user-feedback/' }

export default page
