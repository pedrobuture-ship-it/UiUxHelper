import { Banner, CounterLabel, Heading, Text } from '@primer/react'
import { InlineMessage } from '@primer/react/experimental'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [outage, setOutage] = useState<'nada' | 'comentários' | 'tudo'>('nada')

  return (
    <>
      <p>
        Serviços falham. Degradar com elegância é <b>continuar entregando o principal</b> e dizer com honestidade o que
        está faltando, sem esconder nem dramatizar.
      </p>

      <Section title="Simule uma queda">
        <Segmented label="Fora do ar" value={outage} options={[['nada', 'Nada'], ['comentários', 'Comentários'], ['tudo', 'A própria issue']]} onChange={setOutage} />
        <div style={{ border: '1px solid var(--borderColor-default)', borderRadius: 6, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {outage === 'tudo' ? (
            <Banner variant="critical" title="Não foi possível abrir esta issue" description="Sem o conteúdo principal, a página vira uma página de erro." />
          ) : (
            <>
              {outage === 'comentários' && <Banner variant="warning" title="Parte desta página está indisponível" layout="compact" />}
              <Heading as="h4" variant="small">
                Menu não fecha no celular
              </Heading>
              <Text>Ao tocar fora, o menu continua aberto.</Text>
              <div>
                Comentários{' '}
                {outage === 'comentários' ? <InlineMessage variant="unavailable">Não foi possível carregar os comentários</InlineMessage> : <CounterLabel>4</CounterLabel>}
              </div>
            </>
          )}
        </div>
      </Section>

      <Section title="Primário ou secundário">
        <Table
          head={['', 'Se faltar']}
          rows={[
            [<b>Primário</b>, 'A página não serve: mostre uma página de erro.'],
            [<b>Secundário</b>, 'Mostre a página sem aquilo, ou com um aviso no lugar.'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Nunca mostre um estado vazio comum: a pessoa pode achar que perdeu os dados.',
            'Trecho pequeno: uma mensagem curta com ícone. Área grande: Blankslate com alerta.',
            'Problema no sistema todo: Banner no topo, com link para a página de status.',
            'Poucos avisos por página: no máximo uns cinco.',
            'Se um diálogo não essencial não vai funcionar, tire o que o abre.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/degraded-experiences/' } satisfies PageDoc
