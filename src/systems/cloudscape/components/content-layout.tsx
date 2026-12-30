import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'
import Container from '@cloudscape-design/components/container'
import ContentLayout, { type ContentLayoutProps } from '@cloudscape-design/components/content-layout'
import Header from '@cloudscape-design/components/header'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

const background = 'linear-gradient(120deg, #1b2a52, #274b7a 60%, #2b6f6a)'

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="cs-wide">
      <ContentLayout
        defaultPadding={values.defaultPadding as boolean}
        headerVariant={values.headerVariant as ContentLayoutProps['headerVariant']}
        disableOverlap={values.disableOverlap as boolean}
        headerBackgroundStyle={values.background ? background : undefined}
        breadcrumbs={values.breadcrumbs ? <BreadcrumbGroup items={[{ text: 'Início', href: '#' }, { text: 'Filas', href: '#' }]} /> : undefined}
        secondaryHeader={values.secondary ? <Container>Novidade: filas com prioridade.</Container> : undefined}
        header={
          <Header variant="h1" description="Acompanhe as mensagens de cada serviço.">
            Filas
          </Header>
        }
      >
        <Container header={<Header variant="h2">Resumo</Header>}>12 filas ativas.</Container>
      </ContentLayout>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('headerVariant', 'Cabeçalho', 'default', [
      ['default', 'Padrão', 'Sem tratamento especial.'],
      ['high-contrast', 'Alto contraste', 'Fundo de destaque no cabeçalho.'],
      ['divider', 'Com linha', 'Separa o cabeçalho do conteúdo.'],
    ]),
    bool('breadcrumbs', 'Trilha', false, { prop: 'breadcrumbs' }),
    bool('secondary', 'Cabeçalho secundário', false, { prop: 'secondaryHeader' }),
    bool('background', 'Fundo próprio', false, { prop: 'headerBackgroundStyle' }),
    bool('disableOverlap', 'Sem sobreposição'),
    bool('defaultPadding', 'Margem padrão', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Leiaute para telas <b>expressivas</b>, como a apresentação de um serviço. Em telas de trabalho, com tabelas e
          formulários, use o App layout.
        </>
      }
      sections={[
        {
          title: 'Fundo do cabeçalho',
          good: { caption: 'Cor reservada a uma chamada que merece atenção.', node: <Demo values={{ headerVariant: 'default', background: false, defaultPadding: true }} /> },
          bad: { caption: 'Fundo chamativo numa tela de rotina distrai.', node: <Demo values={{ headerVariant: 'default', background: true, defaultPadding: true, secondary: true }} /> },
        },
      ]}
      tips={['Um só por página, sem aninhar.', 'Se o App layout já mostra trilha e avisos, não repita aqui.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ContentLayout', 'Container', 'Header', ...(v.breadcrumbs ? ['BreadcrumbGroup'] : [])],
      body: [
        '<ContentLayout',
        on('headerVariant', v.headerVariant !== 'default', `  headerVariant="${v.headerVariant}"`),
        on('defaultPadding', v.defaultPadding, '  defaultPadding'),
        on('disableOverlap', v.disableOverlap, '  disableOverlap'),
        on('background', v.background, `  headerBackgroundStyle="${background}"`),
        on('breadcrumbs', v.breadcrumbs, "  breadcrumbs={<BreadcrumbGroup items={[{ text: 'Início', href: '/' }, { text: 'Filas', href: '/filas' }]} />}"),
        on('secondary', v.secondary, '  secondaryHeader={<Container>Novidade: filas com prioridade.</Container>}'),
        line('  header={<Header variant="h1">Filas</Header>}'),
        '>',
        '  <Container header={<Header variant="h2">Resumo</Header>}>12 filas ativas.</Container>',
        '</ContentLayout>',
      ],
    }),
  props: propTable<ContentLayoutProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Cabeçalho da página.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo principal.' },
    { name: 'headerVariant', type: "'default' | 'high-contrast' | 'divider'", default: "'default'", description: 'Tratamento do cabeçalho.' },
    { name: 'headerBackgroundStyle', type: 'string | (mode) => string', default: '—', description: 'CSS `background` do cabeçalho.' },
    { name: 'secondaryHeader', type: 'ReactNode', default: '—', description: 'Elemento ao lado do cabeçalho.' },
    { name: 'breadcrumbs', type: 'ReactNode', default: '—', description: 'Trilha, sem App layout.' },
    { name: 'notifications', type: 'ReactNode', default: '—', description: 'Avisos, sem App layout.' },
    { name: 'defaultPadding', type: 'boolean', default: '—', description: 'Margem quando usado sem App layout.' },
    { name: 'disableOverlap', type: 'boolean', default: '—', description: 'Conteúdo não avança sobre o cabeçalho.' },
    { name: 'maxContentWidth', type: 'number', default: '—', description: 'Largura máxima, centralizada.' },
  ]),
}

export default doc
