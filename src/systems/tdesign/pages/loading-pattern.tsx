import { useEffect, useState } from 'react'
import { Button, Loading, Progress, Skeleton } from 'tdesign-react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const kinds = ['Loading', 'Skeleton', 'Progress'] as const
type Kind = (typeof kinds)[number]

function Page() {
  const [kind, setKind] = useState<Kind>('Loading')
  const [percent, setPercent] = useState(100)

  useEffect(() => {
    if (percent >= 100) return
    const timer = setTimeout(() => setPercent((p) => p + 5), 200)
    return () => clearTimeout(timer)
  }, [percent])

  const busy = percent < 100
  const content = <p style={{ margin: 0 }}>Relatório de vendas: 42 pedidos, 3 pendentes.</p>

  return (
    <>
      <p>
        Toda espera precisa de um sinal. O TDesign tem três: o <b>giro</b>, o <b>esqueleto</b> e a <b>barra de progresso</b>.
      </p>

      <Section title="Experimente">
        <Segmented label="Indicador" value={kind} options={[...kinds]} onChange={setKind} />
        <Button variant="outline" onClick={() => setPercent(0)}>
          Carregar (4 segundos)
        </Button>
        <div className="td-wide" style={{ minHeight: 90 }}>
          {kind === 'Loading' && (
            <Loading loading={busy} text="Carregando…">
              <div style={{ minHeight: 90 }}>{content}</div>
            </Loading>
          )}
          {kind === 'Skeleton' && (
            <Skeleton loading={busy} theme="paragraph" animation="gradient">
              {content}
            </Skeleton>
          )}
          {kind === 'Progress' && (busy ? <Progress percentage={percent} /> : content)}
        </div>
      </Section>

      <Section title="Qual usar">
        <Table
          head={['Indicador', 'Quando', 'Onde']}
          rows={[
            ['Loading', 'A pessoa precisa perceber que algo está sendo processado.', 'No centro da área que espera.'],
            ['Skeleton', 'A página demora e vale mostrar a estrutura antes.', 'No lugar do conteúdo.'],
            ['Progress', 'Pode passar de 4 segundos, ou roda em segundo plano.', 'No centro da página ou do bloco.'],
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Não misture giro e esqueleto na mesma página: confunde carregar a página com atualizar um dado.',
            'O esqueleto imita a estrutura daquela página; não reaproveite o mesmo em todas.',
            'Na primeira carga, o guia de movimento prefere mostrar tudo junto (ou esmaecer) a entrar em sequência.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/loading' }

export default page
