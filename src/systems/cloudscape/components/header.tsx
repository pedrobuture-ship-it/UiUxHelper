import Header, { type HeaderProps } from '@cloudscape-design/components/header'
import Button from '@cloudscape-design/components/button'
import Link from '@cloudscape-design/components/link'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation>
      <Header
        variant={values.variant as HeaderProps['variant']}
        counter={opt(values.counter)}
        description={values.description ? 'Cada fila guarda as mensagens até que um consumidor as processe.' : undefined}
        info={values.info ? <Link variant="info">Info</Link> : undefined}
        actions={
          values.actions ? (
            <SpaceBetween direction="horizontal" size="xs">
              <Button>Excluir</Button>
              <Button variant="primary">Criar fila</Button>
            </SpaceBetween>
          ) : undefined
        }
      >
        {String(values.title)}
      </Header>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Nível', 'h2', [
      ['h1', 'h1', 'Título da página.'],
      ['h2', 'h2', 'Título de contêiner.'],
      ['h3', 'h3', 'Subseção.'],
    ]),
    txt('title', 'Título', 'Filas', { prop: 'children' }),
    txt('counter', 'Contador', '(12)'),
    bool('description', 'Descrição'),
    bool('info', 'Link "Info"', false, { prop: 'info' }),
    bool('actions', 'Ações', true, { prop: 'actions' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Título do que vem abaixo, com espaço para as <b>ações</b> sobre aquele conteúdo, contador e descrição.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Curto, sem ponto final.', node: <Demo values={{ variant: 'h2', title: 'Filas de entrada' }} /> },
          bad: { caption: 'Uma frase inteira vira título.', node: <Demo values={{ variant: 'h2', title: 'Aqui você pode ver e gerenciar todas as suas filas.' }} /> },
        },
      ]}
      tips={['h1 para a página, h2 para contêineres e h3 para subseções.', 'O nível é a hierarquia do documento, não só o tamanho da letra.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Header', ...(v.actions ? ['Button', 'SpaceBetween'] : []), ...(v.info ? ['Link'] : [])],
      body: [
        '<Header',
        on('variant', v.variant !== 'h2', `  variant="${v.variant}"`),
        on('counter', opt(v.counter), `  counter={${JSON.stringify(v.counter)}}`),
        on('description', v.description, '  description="Cada fila guarda as mensagens até serem processadas."'),
        on('info', v.info, '  info={<Link variant="info">Info</Link>}'),
        on('actions', v.actions, '  actions={'),
        on('actions', v.actions, '    <SpaceBetween direction="horizontal" size="xs">'),
        on('actions', v.actions, '      <Button>Excluir</Button>'),
        on('actions', v.actions, '      <Button variant="primary">Criar fila</Button>'),
        on('actions', v.actions, '    </SpaceBetween>'),
        on('actions', v.actions, '  }'),
        '>',
        `  {${JSON.stringify(v.title)}}`,
        '</Header>',
      ],
    }),
  props: propTable<HeaderProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O título.' },
    { name: 'variant', type: "'h1' | 'h2' | 'h3' | 'awsui-h1-sticky'", default: "'h2'", description: 'Nível do título.' },
    { name: 'counter', type: 'string', default: '—', description: 'Contagem ao lado, como "(12)".' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação abaixo.' },
    { name: 'info', type: 'ReactNode', default: '—', description: 'Link "Info" que abre a ajuda.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Botões à direita.' },
    { name: 'headingTagOverride', type: "'h1' … 'h6' | 'div'", default: '—', description: 'Troca só a marcação.' },
  ]),
}

export default doc
