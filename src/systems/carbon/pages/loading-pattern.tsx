import { Button, InlineLoading, Loading, SkeletonPlaceholder, SkeletonText } from '@carbon/react'
import { useEffect, useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [step, setStep] = useState(3)

  // Simula o carregamento progressivo: estrutura, texto, imagem.
  useEffect(() => {
    if (step >= 3) return
    const timer = setTimeout(() => setStep((s) => s + 1), 900)
    return () => clearTimeout(timer)
  }, [step])

  return (
    <>
      <p>Quando algo demora, um sinal visual diz que o pedido está andando e que a tela não travou.</p>

      <Section title="Carregamento progressivo">
        <Button size="sm" disabled={step < 3} onClick={() => setStep(0)}>Carregar de novo</Button>
        <div className="demo stack" style={{ gap: 10, maxWidth: 320 }} aria-busy={step < 3}>
          {step < 2 ? <SkeletonText heading width="60%" /> : <b>Relatório mensal</b>}
          {step < 2 ? <SkeletonText paragraph lineCount={3} /> : <span>Vendas cresceram em três das quatro regiões no período.</span>}
          {step < 3 ? <SkeletonPlaceholder style={{ width: '100%', height: 80 }} /> : <div style={{ height: 80, background: 'var(--cds-layer-accent-01)', display: 'grid', placeItems: 'center' }}>Gráfico</div>}
        </div>
        <p>Primeiro a estrutura, depois o texto, por último o que é pesado ou fora da tela.</p>
      </Section>

      <Section title="Qual indicador">
        <Table
          head={['Situação', 'Use', 'Exemplo']}
          rows={[
            ['Primeira carga de blocos e tabelas', 'Esqueleto', <SkeletonText width="120px" />],
            ['Uma ação isolada processando', 'InlineLoading', <InlineLoading description="Convidando…" />],
            ['A aplicação toda parada', 'Loading com cobertura', <Loading small withOverlay={false} description="Salvando" />],
            ['Demora com quanto falta', 'ProgressBar', 'Envio de arquivos'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Esqueleto serve a contêineres e dados. Botões, campos, menus, modais, toasts e o próprio indicador não têm esqueleto.',
            'Se for levar mais de alguns minutos, considere avisar também com uma notificação.',
            'O leitor de tela precisa saber que começou, travou, falhou ou terminou.',
            'Em listas enormes, “Carregar mais” traz o resto em lotes.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/core/patterns/loading' }
export default page
