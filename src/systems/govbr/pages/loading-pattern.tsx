import { BrLoading, BrSkeleton } from '@govbr-ds/react-components'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>Espera sem sinal parece erro. O indicador depende do quanto se sabe sobre ela.</p>

      <Section title="Qual usar">
        <Table
          head={['Situação', 'Use']}
          rows={[
            ['Espera curta, sem previsão', 'Loading girando.'],
            ['Dá para medir o quanto falta', 'Barra ou porcentagem: o Loading do React só gira.'],
            ['A página está montando', 'Skeleton, no formato do que vai chegar.'],
            ['Ação de um botão', 'O próprio botão em modo carregando.'],
          ]}
        />
      </Section>

      <Section title="Veja">
        <div className="row">
          <BrLoading />
          <BrLoading label="Carregando os seus pedidos…" />
        </div>
        <div style={{ maxWidth: 320 }}>
          <BrSkeleton />
        </div>
      </Section>

      <Section title="Boas práticas">
        <Points
          items={['Se demorar muito, explique o que está acontecendo.', 'Um indicador por área, não um em cada item.', 'Anuncie o fim da espera também para leitores de tela.']}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/components/loading' }

export default page
