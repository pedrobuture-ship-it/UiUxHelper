import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs'
import { Tab, TabList } from '@astryxdesign/core/TabList'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { NoNavigation } from '../demo'

function Page() {
  const [tab, setTab] = useState('membros')

  return (
    <>
      <p>
        Na dúvida, comece pela barra lateral: ela absorve destinos que ainda não foram planejados. A barra do topo serve a
        uma navegação rasa que vai continuar rasa.
      </p>

      <Section title="Qual peça">
        <Table
          head={['Peça', 'Quando']}
          rows={[
            [<code>SideNav</code>, 'Cinco ou mais destinos, grupos, itens aninhados'],
            [<code>TopNav</code>, 'Até cinco itens sempre à vista, ou telas cheias de controles'],
            ['As duas', 'Um conjunto de produtos: o topo troca de produto, a lateral navega nele'],
            [<code>Breadcrumbs</code>, 'Complemento: mostra onde a pessoa está e permite subir'],
            [<code>TabList</code>, 'Alternar visões da mesma página'],
          ]}
        />
      </Section>

      <Section title="Trilha e abas">
        <NoNavigation>
          <Breadcrumbs label="Exemplo">
            <BreadcrumbItem href="/equipe">Equipe</BreadcrumbItem>
            <BreadcrumbItem href="/equipe/ajustes">Ajustes</BreadcrumbItem>
            <BreadcrumbItem isCurrent>Membros</BreadcrumbItem>
          </Breadcrumbs>
          <TabList value={tab} onChange={setTab}>
            <Tab value="membros" label="Membros" />
            <Tab value="convites" label="Convites" />
            <Tab value="papeis" label="Papéis" />
          </TabList>
        </NoNavigation>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Marque a página atual (isSelected), para não depender só da cor.',
            'Abas não são passos de um processo nem filtro: para isso, Stepper e controles de filtro.',
            'Trilha com no máximo cinco níveis, e nenhuma nas páginas sem pai.',
            'Não repita a identidade do produto no topo e na lateral.',
            'Em telas estreitas a navegação vira MobileNav.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/layout' }

export default page
