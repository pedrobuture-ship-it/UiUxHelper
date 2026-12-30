import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Uma página de lista serve para <b>percorrer rápido e achar logo</b>: filtrar, comparar, agir sobre um ou vários e
        chegar ao detalhe.
      </p>

      <Section title="Achar">
        <Cards
          items={[
            { title: 'Consulta', text: 'Várias condições preenchidas e enviadas de uma vez.' },
            { title: 'Filtro', text: 'O resultado muda a cada ajuste.' },
            { title: 'Busca', text: 'Uma palavra procurada em vários campos.' },
          ]}
        />
        <Points items={['Descubra se as pessoas já sabem o que procuram ou estão explorando.', 'Quanto mais frequente a busca, mais rápida ela precisa ser.', 'Combine o desempenho com quem desenvolve antes de escolher.']} />
      </Section>

      <Section title="Carregar mais">
        <Table
          head={['Modo', 'Quando']}
          rows={[
            ['Paginação', 'O padrão. Ao voltar, mantenha a posição e marque o já visto.'],
            ['Carregar na mesma página', 'Quando o que interessa costuma estar no topo, como e-mails e novidades.'],
            ['Ver tudo', 'Para levar à lista completa.'],
          ]}
        />
      </Section>

      <Section title="Agir">
        <Points
          items={[
            'Ao marcar itens, mostre as ações em lote numa barra.',
            'Criar: botão no canto superior direito (abre diálogo, painel ou página) ou botão tracejado onde o item vai nascer.',
            'O item recém-criado aparece em primeiro lugar e ganha um destaque breve.',
          ]}
        />
      </Section>

      <Section title="Leiaute">
        <Points items={['Uma coluna, com os filtros em cima: do geral ao específico.', 'Duas colunas, quando há muitos filtros e largura de sobra.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/data-list' }

export default page
