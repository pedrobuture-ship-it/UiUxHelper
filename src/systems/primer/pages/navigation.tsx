import { Breadcrumbs, Link } from '@primer/react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const open = (id: string, name: string) => (
  <Link href={`#/primer/${id}`} inline>
    {name}
  </Link>
)

function Page() {
  return (
    <>
      <p>
        Navegar bem é saber <b>onde se está</b> e <b>para onde dá para ir</b>, com poucas escolhas e transições que não
        interrompem à toa.
      </p>

      <Section title="O quanto o contexto muda">
        <Cards
          items={[
            { title: 'Outra página', text: 'Endereço novo. A filha precisa de um caminho de volta.' },
            { title: 'Mesma página, outro estado', text: 'Sem recarregar tudo. O endereço pode ou não mudar.' },
            { title: 'Outro ponto da página', text: 'Rolagem ou foco. Âncora muda o endereço.' },
            { title: 'Diálogo', text: 'Contexto leve: o foco entra e a página fica travada atrás.' },
          ]}
        />
        <div style={{ marginTop: 12 }}>
          <Breadcrumbs>
            <Breadcrumbs.Item href="#/primer/navigation">Configurações</Breadcrumbs.Item>
            <Breadcrumbs.Item href="#/primer/navigation">Segredos</Breadcrumbs.Item>
            <Breadcrumbs.Item href="#/primer/navigation" selected>
              Novo segredo
            </Breadcrumbs.Item>
          </Breadcrumbs>
        </div>
      </Section>

      <Section title="Que componente usar">
        <p>Clique para abrir cada um.</p>
        <Table
          head={['Componente', 'Para', 'Muda o endereço?']}
          rows={[
            [open('navlist', 'NavList'), 'Lista lateral de páginas', 'Sim'],
            [open('underlinenav', 'UnderlineNav'), 'Abas entre páginas', 'Sim'],
            [open('underlinepanels', 'UnderlinePanels'), 'Abas que trocam um painel', 'Não'],
            [open('breadcrumbs', 'Breadcrumbs'), 'Caminho até a página', 'Sim'],
            [open('pagination', 'Pagination'), 'Lista longa em partes', 'Sim'],
            [open('treeview', 'TreeView'), 'Escolher numa hierarquia', 'Depende'],
            [open('segmentedcontrol', 'SegmentedControl'), 'Filtrar ou trocar a visão', 'Depende'],
            [open('actionmenu', 'ActionMenu'), 'Ações; também recebe o que não coube', 'Depende'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Não misture abas que mudam o endereço com abas que só trocam o painel.',
            'A navegação fica junto do conteúdo que ela muda; a paginação, logo abaixo da lista.',
            'Antes de sair de um formulário alterado, lembre que dados podem se perder.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/navigation/' } satisfies PageDoc
