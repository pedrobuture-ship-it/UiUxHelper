import Button from '@cloudscape-design/components/button'
import ExpandableSection, { type ExpandableSectionProps } from '@cloudscape-design/components/expandable-section'
import Link from '@cloudscape-design/components/link'
import { propTable } from '../../code'
import { bool, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  const variant = values.variant as ExpandableSectionProps['variant']
  const container = variant === 'container' || variant === 'stacked'
  return (
    <NoNavigation>
      <ExpandableSection
        key={`${values.variant}-${values.open}`}
        variant={variant}
        defaultExpanded={values.open as boolean}
        headerText="Configurações avançadas"
        headerCounter={values.counter && container ? '(3)' : undefined}
        headerDescription={values.description && container ? 'Valem só para esta fila.' : undefined}
        headerActions={values.actions && container ? <Button>Restaurar</Button> : undefined}
        headerInfo={values.info && container ? <Link variant="info">Info</Link> : undefined}
      >
        Tempo de retenção, tamanho máximo da mensagem e atraso de entrega.
      </ExpandableSection>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('variant', 'Variante', 'container', [
      ['default', 'Padrão'],
      ['footer', 'Rodapé'],
      ['container', 'Contêiner'],
      ['stacked', 'Empilhada'],
      ['navigation', 'Navegação'],
      ['inline', 'Na linha'],
    ]),
    bool('open', 'Começa aberta', false, { prop: 'defaultExpanded' }),
    bool('counter', 'Contador', false, { prop: 'headerCounter', hint: 'Só nas variantes contêiner e empilhada.' }),
    bool('description', 'Descrição', false, { prop: 'headerDescription', hint: 'Só nas variantes contêiner e empilhada.' }),
    bool('actions', 'Ação no título', false, { prop: 'headerActions', hint: 'Só nas variantes contêiner e empilhada.' }),
    bool('info', 'Link "Info"', false, { prop: 'headerInfo', hint: 'Só nas variantes contêiner e empilhada.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Recolhe conteúdo <b>secundário</b>, como opções avançadas, para a página ficar mais curta.
        </>
      }
      sections={[
        {
          title: 'O que esconder',
          good: { caption: 'Opções que poucos precisam mudar.', node: <Demo values={{ variant: 'default', open: true }} /> },
          bad: {
            caption: 'Um erro escondido pode passar despercebido.',
            node: (
              <ExpandableSection headerText="Detalhes">
                Falha ao salvar a fila.
              </ExpandableSection>
            ),
          },
        },
      ]}
      tips={['Não aninhe seções recolhíveis.', 'No máximo uma ação no título; mais que isso, use um menu.']}
    />
  ),
  code: (v) => {
    const container = v.variant === 'container' || v.variant === 'stacked'
    return example({
      imports: ['ExpandableSection', ...(container && v.actions ? ['Button'] : []), ...(container && v.info ? ['Link'] : [])],
      body: [
        '<ExpandableSection',
        on('variant', v.variant !== 'default', `  variant="${v.variant}"`),
        on('open', v.open, '  defaultExpanded'),
        '  headerText="Configurações avançadas"',
        on('counter', container && v.counter, '  headerCounter="(3)"'),
        on('description', container && v.description, '  headerDescription="Valem só para esta fila."'),
        on('actions', container && v.actions, '  headerActions={<Button>Restaurar</Button>}'),
        on('info', container && v.info, '  headerInfo={<Link variant="info">Info</Link>}'),
        '>',
        '  Tempo de retenção e tamanho máximo da mensagem.',
        '</ExpandableSection>',
      ],
    })
  },
  props: propTable<ExpandableSectionProps>()([
    { name: 'headerText', type: 'ReactNode', default: '—', description: 'Título que abre e fecha.' },
    { name: 'variant', type: "'default' | 'footer' | 'container' | 'stacked' | 'navigation' | 'inline'", default: "'default'", description: 'Aparência.' },
    { name: 'expanded', type: 'boolean', default: '—', description: 'Estado controlado.' },
    { name: 'defaultExpanded', type: 'boolean', default: '—', description: 'Estado inicial.' },
    { name: 'onChange', type: '({ detail: { expanded } }) => void', default: '—', description: 'Abrir ou fechar.' },
    { name: 'headerCounter', type: 'string', default: '—', description: 'Contagem.' },
    { name: 'headerDescription', type: 'ReactNode', default: '—', description: 'Explicação.' },
    { name: 'headerActions', type: 'ReactNode', default: '—', description: 'Ação no título.' },
    { name: 'headerInfo', type: 'ReactNode', default: '—', description: 'Link de ajuda.' },
    { name: 'disableContentPaddings', type: 'boolean', default: '—', description: 'Conteúdo sem margem.' },
  ]),
}

export default doc
