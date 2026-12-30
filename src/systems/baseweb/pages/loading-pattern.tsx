import { Button } from 'baseui/button'
import { ProgressBar } from 'baseui/progress-bar'
import { Skeleton } from 'baseui/skeleton'
import { Spinner } from 'baseui/spinner'
import { useEffect, useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const kinds = { skeleton: 'Skeleton', spinner: 'Spinner', bar: 'Progress bar', button: 'No botão' }
type Kind = keyof typeof kinds

function Demo({ kind }: { kind: Kind }) {
  const [progress, setProgress] = useState(100)
  const loading = progress < 100

  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setProgress((p) => Math.min(100, p + 5)), 120)
    return () => clearTimeout(timer)
  }, [progress, loading])

  return (
    <>
      <div className="row">
        <Button size="compact" isLoading={kind === 'button' && loading} onClick={() => setProgress(0)}>
          Carregar
        </Button>
      </div>
      <div className="info" aria-busy={loading} style={{ minHeight: 96, maxWidth: 360, justifyContent: 'center' }}>
        {!loading || kind === 'button' ? (
          <>
            <strong>Aeroporto de Recife</strong>
            <span>Ontem, 18:20</span>
            <span>R$ 42,90 no cartão</span>
          </>
        ) : kind === 'skeleton' ? (
          <Skeleton rows={3} width="220px" height="72px" animation />
        ) : kind === 'spinner' ? (
          <Spinner role="status" aria-label="Carregando" style={{ alignSelf: 'center' }} />
        ) : (
          <ProgressBar value={progress} showLabel getProgressLabel={(v) => `${v}% carregado`} />
        )}
      </div>
    </>
  )
}

function Page() {
  const [kind, setKind] = useState<Kind>('skeleton')
  return (
    <>
      <p>
        A espera incomoda menos quando a pessoa sabe <b>o que</b> está vindo e <b>quanto falta</b>. Escolha o indicador
        pelo que você consegue informar.
      </p>

      <Section title="Compare">
        <Segmented label="Indicador" value={kind} options={Object.entries(kinds) as [Kind, string][]} onChange={setKind} />
        <Demo key={kind} kind={kind} />
      </Section>

      <Section title="Qual usar">
        <Table
          head={['Situação', 'Use']}
          rows={[
            ['A forma do conteúdo é conhecida', 'Skeleton'],
            ['Espera curta, sem previsão', 'Spinner'],
            ['Dá para medir', 'Progress bar'],
            ['Etapas contadas', <>Progress bar com <code>steps</code></>],
            ['A pessoa clicou num botão', <><code>isLoading</code> no próprio botão</>],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Um indicador por região. Vários giros na tela parecem defeito.',
            'O Skeleton deve ter o tamanho do conteúdo, para nada pular quando ele chegar.',
            <>Marque a região com <code>aria-busy</code> e dê nome ao Spinner.</>,
            'Se passar de alguns segundos, explique o que está acontecendo e permita cancelar.',
            'Se falhar, diga e ofereça tentar de novo no mesmo lugar.',
          ]}
        />
        <p>A documentação descreve cada componente em separado; a comparação e as regras são um resumo nosso.</p>
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/skeleton/' }
export default doc
