import { useState } from 'react'
import { Breadcrumb, BreadcrumbItem, Card, CardBody, Masthead, MastheadBrand, MastheadLogo, MastheadMain, MastheadToggle, Nav, NavItem, NavList, Page, PageSection, PageSidebar, PageSidebarBody, PageToggleButton, Title, type PageProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, lines } from '../kit'

const items = ['Visão geral', 'Projetos', 'Pessoas']

function Demo({ values, height = 420 }: { values: Values; height?: number }) {
  const [active, setActive] = useState(0)
  const masthead = (
    <Masthead>
      <MastheadMain>
        {!!values.sidebar && (
          <MastheadToggle>
            <PageToggleButton isHamburgerButton aria-label="Abrir ou fechar o menu" />
          </MastheadToggle>
        )}
        <MastheadBrand>
          <MastheadLogo href="#inicio">
            <b>Meu aplicativo</b>
          </MastheadLogo>
        </MastheadBrand>
      </MastheadMain>
    </Masthead>
  )
  const sidebar = (
    <PageSidebar>
      <PageSidebarBody>
        <Nav aria-label="Principal da página" onSelect={(_, r) => setActive(Number(r.itemId))}>
          <NavList>
            {items.map((t, i) => (
              <NavItem key={t} itemId={i} isActive={i === active} to="#secao">
                {t}
              </NavItem>
            ))}
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  )
  return (
    <NoNavigation className="ptf-full" style={{ height }}>
      <Page
        masthead={masthead}
        sidebar={values.sidebar ? sidebar : undefined}
        isManagedSidebar={!!values.sidebar}
        isContentFilled={values.isContentFilled as boolean}
        mainAriaLabel="Exemplo de conteúdo"
        breadcrumb={
          values.breadcrumb ? (
            <Breadcrumb>
              <BreadcrumbItem to="#inicio">Início</BreadcrumbItem>
              <BreadcrumbItem isActive>{items[active]}</BreadcrumbItem>
            </Breadcrumb>
          ) : undefined
        }
      >
        <PageSection>
          <Title headingLevel="h2">{items[active]}</Title>
          <p>{String(values.description)}</p>
        </PageSection>
        <PageSection isFilled={values.isContentFilled as boolean} variant={values.secondary ? 'secondary' : 'default'} aria-label="Corpo">
          <Card>
            <CardBody>Conteúdo principal.</CardBody>
          </Card>
        </PageSection>
      </Page>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('description', 'Descrição do cabeçalho', 'Acompanhe o que mudou esta semana.'),
    bool('sidebar', 'Navegação lateral', true),
    bool('breadcrumb', 'Trilha', true),
    bool('secondary', 'Fundo secundário no corpo', true),
    bool('isContentFilled', 'Corpo ocupa a altura toda', true, { prop: 'isContentFilled' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.sidebar)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A <b>moldura do aplicativo</b>: faixa do topo, navegação, trilha, cabeçalho e seções do corpo, já no lugar certo e adaptados à largura.
        </>
      }
      sections={[
        {
          title: 'Cabeçalho',
          good: { caption: 'Curto: título e, se precisar, uma frase. O conteúdo aparece logo.', node: <Demo values={{ description: 'Todos os projetos da equipe.' }} height={240} /> },
          bad: {
            caption: 'Um cabeçalho com um manual inteiro empurra o conteúdo para fora da tela.',
            node: <Demo values={{ description: 'Nesta tela você encontra os projetos. '.repeat(8) }} height={240} />,
          },
        },
      ]}
      tips={[
        'Toda página tem um cabeçalho com título.',
        'A trilha, quando existe, é o primeiro elemento abaixo da faixa do topo.',
        'Em telas estreitas a navegação lateral se esconde e volta pelo botão do menu (isManagedSidebar).',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Page', 'PageSection', 'Masthead', 'MastheadMain', 'MastheadBrand', 'MastheadLogo', 'Title', ...(v.sidebar ? ['MastheadToggle', 'PageToggleButton', 'PageSidebar', 'PageSidebarBody', 'Nav', 'NavList', 'NavItem'] : []), ...(v.breadcrumb ? ['Breadcrumb', 'BreadcrumbItem'] : [])],
      setup: lines(
        'const masthead = (',
        '  <Masthead>',
        '    <MastheadMain>',
        !!v.sidebar && ['      <MastheadToggle>', 'sidebar'],
        !!v.sidebar && '        <PageToggleButton isHamburgerButton aria-label="Abrir ou fechar o menu" />',
        !!v.sidebar && '      </MastheadToggle>',
        '      <MastheadBrand>',
        '        <MastheadLogo href="/">Meu aplicativo</MastheadLogo>',
        '      </MastheadBrand>',
        '    </MastheadMain>',
        '  </Masthead>',
        ')',
        !!v.sidebar && ['const sidebar = (', 'sidebar'],
        !!v.sidebar && '  <PageSidebar>',
        !!v.sidebar && '    <PageSidebarBody>',
        !!v.sidebar && '      <Nav aria-label="Principal">',
        !!v.sidebar && '        <NavList>',
        !!v.sidebar && '          <NavItem to="/projetos" isActive>Projetos</NavItem>',
        !!v.sidebar && '        </NavList>',
        !!v.sidebar && '      </Nav>',
        !!v.sidebar && '    </PageSidebarBody>',
        !!v.sidebar && '  </PageSidebar>',
        !!v.sidebar && ')',
      ),
      body: lines(
        '<Page',
        '  masthead={masthead}',
        !!v.sidebar && ['  sidebar={sidebar}', 'sidebar'],
        !!v.sidebar && ['  isManagedSidebar', 'sidebar'],
        !!v.isContentFilled && ['  isContentFilled', 'isContentFilled'],
        !!v.breadcrumb && ['  breadcrumb={', 'breadcrumb'],
        !!v.breadcrumb && '    <Breadcrumb>',
        !!v.breadcrumb && '      <BreadcrumbItem to="/">Início</BreadcrumbItem>',
        !!v.breadcrumb && '      <BreadcrumbItem isActive>Projetos</BreadcrumbItem>',
        !!v.breadcrumb && '    </Breadcrumb>',
        !!v.breadcrumb && '  }',
        '>',
        '  <PageSection>',
        '    <Title headingLevel="h1">Projetos</Title>',
        [`    <p>{${JSON.stringify(String(v.description))}}</p>`, 'description'],
        '  </PageSection>',
        [`  <PageSection${v.isContentFilled ? ' isFilled' : ''}${v.secondary ? ' variant="secondary"' : ''} aria-label="Corpo">`, v.secondary ? 'secondary' : 'isContentFilled'],
        '    Conteúdo principal.',
        '  </PageSection>',
        '</Page>',
      ),
    }),
  props: propTable<PageProps>()([
    { name: 'masthead', type: 'ReactNode', default: '—', description: 'A faixa do topo.' },
    { name: 'sidebar', type: 'ReactNode', default: '—', description: 'PageSidebar com a navegação.' },
    { name: 'breadcrumb', type: 'ReactNode', default: '—', description: 'Trilha acima do conteúdo.' },
    { name: 'isManagedSidebar', type: 'boolean', default: 'false', description: 'A própria página abre e fecha a lateral conforme a largura.' },
    { name: 'isContentFilled', type: 'boolean', default: 'false', description: 'Faz a área principal preencher a altura.' },
    { name: 'skipToContent', type: 'ReactElement', default: '—', description: 'Atalho de teclado para o conteúdo (SkipToContent).' },
    { name: 'mainContainerId', type: 'string', default: '—', description: 'Id da área principal, alvo do atalho.' },
  ]),
}

export default doc
