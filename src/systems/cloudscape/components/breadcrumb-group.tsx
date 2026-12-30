import BreadcrumbGroup, { type BreadcrumbGroupProps } from '@cloudscape-design/components/breadcrumb-group'
import { line, propTable } from '../../code'
import { range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const trail = (last: string, levels: number) => [
  { text: 'Serviço de filas', href: '#/' },
  ...['Filas', 'pedidos-novos', 'Mensagens', 'Detalhes'].slice(0, levels - 2).map((text) => ({ text, href: '#/' })),
  { text: last, href: '#/atual' },
]

const crumbs = (items: string[]) => (
  <NoNavigation>
    <BreadcrumbGroup ariaLabel="Trilha" items={items.map((text) => ({ text, href: '#' }))} />
  </NoNavigation>
)

const doc: ComponentDoc = {
  controls: [
    txt('last', 'Página atual', 'Editar', { prop: 'items' }),
    range('levels', 'Níveis', 4, [2, 6, 1], { prop: 'items' }),
  ],
  Preview: ({ values }) => (
    <NoNavigation className="cs-wide">
      <BreadcrumbGroup ariaLabel="Trilha" items={trail(String(values.last), values.levels as number)} />
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>onde a página está</b> na estrutura do site, não o caminho que a pessoa fez. Cada página tem uma única
          trilha.
        </>
      }
      sections={[
        { title: 'Começo da trilha', good: { caption: 'Parte do início da aplicação.', node: crumbs(['Serviço de filas', 'Filas', 'pedidos']) }, bad: { caption: 'Histórico de navegação não é hierarquia.', node: crumbs(['Busca', 'Ajuda', 'pedidos']) } },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['BreadcrumbGroup'],
      body: [
        '<BreadcrumbGroup',
        '  ariaLabel="Trilha"',
        '  items={[',
        ...trail(String(v.last), v.levels as number).map((i, n, all) => line(`    { text: ${JSON.stringify(i.text)}, href: '${i.href}' },`, n === all.length - 1 ? 'last' : n > 1 ? 'levels' : undefined)),
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<BreadcrumbGroupProps>()([
    { name: 'items', type: 'ReadonlyArray<{ text; href }>', default: '[]', description: 'Do início à página atual.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome da trilha para o leitor de tela.' },
    { name: 'onFollow', type: '({ detail }) => void', default: '—', description: 'Para roteadores no cliente.' },
    { name: 'onClick', type: '({ detail }) => void', default: '—', description: 'Clique num item.' },
  ]),
}

export default doc
