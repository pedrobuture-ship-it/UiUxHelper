import { Breadcrumb, BreadcrumbItem, type BreadcrumbProps } from '@carbon/react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const here = '#/carbon/breadcrumb'

const doc: ComponentDoc = {
  controls: [choice('size', 'Tamanho', 'md', ['sm', 'md']), bool('noTrailingSlash', 'Sem barra no fim'), bool('current', 'Mostrar a página atual', true, { prop: false })],
  Preview: ({ values }) => (
    <Breadcrumb size={values.size as BreadcrumbProps['size']} noTrailingSlash={values.noTrailingSlash as boolean} aria-label="Trilha">
      <BreadcrumbItem href={here}>Início</BreadcrumbItem>
      <BreadcrumbItem href={here}>Projetos</BreadcrumbItem>
      <BreadcrumbItem href={here}>Portal</BreadcrumbItem>
      {values.current ? <BreadcrumbItem href={here} isCurrentPage>Ajustes</BreadcrumbItem> : null}
    </Breadcrumb>
  ),
  Usage: () => <Usage intro="Mostra onde a página está na hierarquia e deixa subir de nível." tips={['Não substitui a navegação principal.', 'Reflita a hierarquia, não o histórico de cliques.', 'Com a página atual no fim, ela não é um link clicável de fato.']} />,
  code: (v) => example({ imports: ['Breadcrumb', 'BreadcrumbItem'], body: jsx('Breadcrumb', [str('size', v.size, 'md'), flag('noTrailingSlash', v.noTrailingSlash), { text: 'aria-label="Trilha"' }], [line('<BreadcrumbItem href="/">Início</BreadcrumbItem>'), line('<BreadcrumbItem href="/projetos">Projetos</BreadcrumbItem>'), ...(v.current ? [line('<BreadcrumbItem href="#" isCurrentPage>Ajustes</BreadcrumbItem>', 'current')] : [])]) }),
  props: propTable<BreadcrumbProps>()([
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho do texto.' },
    { name: 'noTrailingSlash', type: 'boolean', default: 'false', description: 'Tira a última barra.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da navegação.' },
    { name: 'children', type: 'BreadcrumbItem', default: '—', description: 'Níveis.' },
  ]),
}
export default doc
