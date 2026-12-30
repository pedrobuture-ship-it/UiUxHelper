import { BreadcrumbItem, Breadcrumbs, type BreadcrumbsProps } from '@astryxdesign/core/Breadcrumbs'
import { House } from 'lucide-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, lucide } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Estilo', 'default', [['default', 'Padrão'], ['supporting', 'Discreto', 'Menor, para telas densas.']]),
    choice('separator', 'Separador', '/', [['/', 'Barra'], ['·', 'Ponto'], ['—', 'Traço']]),
    bool('startIcon', 'Ícone no início'),
    bool('menu', 'Menu num nível', false, { hint: 'Para trocar entre irmãos sem voltar. O nível com menu deixa de ser link.' }),
  ],
  Preview: ({ values }) => (
    <NoNavigation>
      <Breadcrumbs variant={values.variant as BreadcrumbsProps['variant']} separator={String(values.separator)} label="Trilha">
        <BreadcrumbItem href="#" startIcon={values.startIcon ? <House size={14} /> : undefined}>
          Início
        </BreadcrumbItem>
        {values.menu ? (
          <BreadcrumbItem menu={[{ label: 'Relatórios' }, { label: 'Pedidos' }, { label: 'Clientes' }]}>Relatórios</BreadcrumbItem>
        ) : (
          <BreadcrumbItem href="#">Relatórios</BreadcrumbItem>
        )}
        <BreadcrumbItem isCurrent>Vendas de março</BreadcrumbItem>
      </Breadcrumbs>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>Breadcrumbs mostram <b>onde a página fica</b> na hierarquia e deixam subir de nível. Complementam a navegação principal, não a substituem.</>}
      sections={[
        {
          title: 'O último item',
          good: {
            caption: 'A página atual aparece, sem link.',
            node: (
              <NoNavigation>
                <Breadcrumbs label="Exemplo certo">
                  <BreadcrumbItem href="#">Loja</BreadcrumbItem>
                  <BreadcrumbItem isCurrent>Canecas</BreadcrumbItem>
                </Breadcrumbs>
              </NoNavigation>
            ),
          },
          bad: {
            caption: 'Uma trilha de um nível só não ajuda ninguém.',
            node: (
              <Breadcrumbs label="Exemplo errado">
                <BreadcrumbItem isCurrent>Início</BreadcrumbItem>
              </Breadcrumbs>
            ),
          },
        },
      ]}
      tips={['Coloque acima do título da página.', 'Use os mesmos nomes das páginas; acima de cinco níveis, repense a hierarquia.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BreadcrumbItem', 'Breadcrumbs'],
      extraImports: [!!v.startIcon && lucide('House')],
      body: jsx(
        'Breadcrumbs',
        [str('variant', v.variant, 'default'), str('separator', v.separator, '/'), line('label="Trilha"')],
        [
          line(v.startIcon ? '<BreadcrumbItem href="/" startIcon={<House size={14} />}>Início</BreadcrumbItem>' : '<BreadcrumbItem href="/">Início</BreadcrumbItem>', 'startIcon'),
          line(v.menu ? '<BreadcrumbItem menu={[{ label: \'Relatórios\' }, { label: \'Pedidos\' }, { label: \'Clientes\' }]}>Relatórios</BreadcrumbItem>' : '<BreadcrumbItem href="/relatorios">Relatórios</BreadcrumbItem>', 'menu'),
          line('<BreadcrumbItem isCurrent>Vendas de março</BreadcrumbItem>'),
        ],
      ),
    }),
  props: propTable<BreadcrumbsProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'BreadcrumbItem de cada nível.' },
    { name: 'variant', type: "'default' | 'supporting'", default: "'default'", description: 'Tamanho e cor do texto.' },
    { name: 'separator', type: 'ReactNode', default: "'/'", description: 'Sinal entre os itens.' },
    { name: 'label', type: 'string', default: "'Breadcrumb'", description: 'Nome da região de navegação.' },
  ]),
}

export default doc
