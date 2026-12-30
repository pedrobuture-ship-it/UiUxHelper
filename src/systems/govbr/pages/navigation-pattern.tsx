import { BrBreadcrumbs } from '@govbr-ds/react-components'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { NoNavigation } from '../demo'

function Page() {
  return (
    <>
      <p>Navegar é chegar à informação ou concluir a tarefa. A estrutura vem antes dos menus.</p>

      <Section title="Antes de desenhar">
        <Cards
          items={[
            { title: '1. Inventário', text: 'Quem usa e o que cada grupo mais precisa fazer.' },
            { title: '2. Prioridade', text: 'Alta, média ou baixa; o mais usado ganha destaque.' },
            { title: '3. Sequência', text: 'Os caminhos que as pessoas de fato percorrem.' },
            { title: '4. Desconstrução', text: 'Fluxos grandes viram etapas menores.' },
            { title: '5. Hierarquia', text: 'O mais relevante no topo, dando acesso ao resto.' },
          ]}
        />
      </Section>

      <Section title="Relações">
        <Table
          head={['Movimento', 'Entre quem']}
          rows={[
            ['Descendente', 'Do pai para o filho.'],
            ['Ascendente', 'Do filho de volta ao pai: mantenha sempre esse acesso.'],
            ['Lateral', 'Entre irmãos, de mesma prioridade e contexto.'],
            ['Cruzada', 'Um link para qualquer lugar do sistema.'],
            ['Externa', 'Um link para fora.'],
          ]}
        />
        <NoNavigation>
          <BrBreadcrumbs crumbs={[{ label: 'Serviços', href: '/servicos' }, { label: 'Agendamentos', href: '/agendamentos' }, { label: 'Novo' }]} />
        </NoNavigation>
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Previsível: quem chega agora e quem já conhece aprendem rápido.',
            'Mostre onde a pessoa está e o que se relaciona com aquilo.',
            'Textos de link que façam sentido sozinhos, para quem pula de link em link.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/design/navegacao' }

export default page
