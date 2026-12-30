import { ProgressBar, SkeletonBox, Spinner, Text } from '@primer/react'
import { SkeletonAvatar, SkeletonText } from '@primer/react/experimental'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [seconds, setSeconds] = useState(2)
  const advice =
    seconds < 1
      ? 'Não mostre nada: um indicador piscando parece lentidão.'
      : seconds <= 3
        ? 'Indicador sem medida: não dá tempo de ler um progresso.'
        : seconds <= 10
          ? 'Progresso com medida, se for possível saber.'
          : 'Progresso com medida e a tarefa em segundo plano, sem bloquear o resto.'

  return (
    <>
      <p>
        Primeiro, acelere o processo. Quando a espera for inevitável, <b>mostre que algo acontece</b>: silêncio parece
        falha. Vários componentes já trazem o próprio estado de carregamento; use esse antes de criar outro.
      </p>

      <Section title="Quanto tempo vai levar?">
        <Range label="Espera estimada" value={seconds} min={0.5} max={15} step={0.5} unit="s" onChange={setSeconds} />
        <p role="status">
          <b>{advice}</b>
        </p>
        <div style={{ minHeight: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {seconds >= 1 && seconds <= 3 && <Spinner srText="Carregando" />}
          {seconds > 3 && (
            <div style={{ width: 260 }}>
              <ProgressBar aria-label="Progresso de exemplo" progress={45} animated />
            </div>
          )}
        </div>
      </Section>

      <Section title="Indicadores">
        <Table
          head={['Indicador', 'Para quê']}
          rows={[
            ['Spinner', 'O mais versátil: no lugar do conteúdo ou ao lado de uma mensagem.'],
            ['Esqueleto', 'Áreas grandes: mostra o formato do que vem e parece mais rápido.'],
            ['Barra de progresso', 'Quando dá para medir.'],
            ['Texto', 'Acompanha qualquer um deles para dizer o que está carregando.'],
          ]}
        />
        <div style={{ display: 'flex', gap: 12, maxWidth: 360 }} aria-busy="true" aria-label="Exemplo de esqueleto">
          <SkeletonAvatar size={40} />
          <div style={{ flex: 1 }}>
            <SkeletonText lines={2} />
            <SkeletonBox height={40} />
          </div>
        </div>
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Mostre cada item assim que chegar, o mais importante primeiro.',
            'Ponha o indicador onde o conteúdo vai aparecer, sem fazer a página pular.',
            'Vários indicadores juntos viram um só.',
            'Um único anúncio para leitores de tela, não um por pedaço.',
            'Termine sempre: com o conteúdo ou com o erro e um jeito de tentar de novo.',
          ]}
        />
        <Text size="small">Tela de espera inteira só para processos longos que mudam muito o contexto, como criar um repositório.</Text>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/loading/' } satisfies PageDoc
