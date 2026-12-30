import { BrBreadcrumbs, type BrBreadcrumbsProps } from '@govbr-ds/react-components'
import { jsx, line, propTable } from '../../code'
import { range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const trail = ['Serviços', 'Documentos', 'Segunda via', 'Agendamento']

const crumbs = (levels: number, current: string) => [
  { label: 'Página inicial', isHome: true, href: '#' },
  ...trail.slice(0, levels - 1).map((label) => ({ label, href: '#' })),
  { label: current, active: true },
]

const doc: ComponentDoc = {
  controls: [txt('current', 'Página atual', 'Confirmação'), range('levels', 'Níveis anteriores', 3, [1, 4, 1], { prop: 'crumbs' })],
  Preview: ({ values }) => (
    <NoNavigation>
      <BrBreadcrumbs crumbs={crumbs(Number(values.levels), String(values.current))} />
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          A trilha mostra o <b>caminho até a página</b> e deixa voltar a qualquer nível.
        </>
      }
      sections={[
        {
          title: 'Último item',
          good: {
            caption: 'A página atual aparece, sem link.',
            node: (
              <NoNavigation>
                <BrBreadcrumbs crumbs={crumbs(2, 'Passaporte')} />
              </NoNavigation>
            ),
          },
          bad: {
            caption: 'Sem a página atual, não se sabe onde se está.',
            node: (
              <NoNavigation>
                <BrBreadcrumbs crumbs={crumbs(3, '').slice(0, -1)} />
              </NoNavigation>
            ),
          },
        },
      ]}
      tips={['Não substitui o menu.', 'Em serviço com passos em sequência, use o Step.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrBreadcrumbs'],
      setup: [
        line('const crumbs = ['),
        line("  { label: 'Página inicial', isHome: true, href: '/' },"),
        ...trail.slice(0, Number(v.levels) - 1).map((label) => line(`  { label: '${label}', href: '#' },`, 'levels')),
        line(`  { label: ${JSON.stringify(v.current)}, active: true },`, 'current'),
        line(']'),
        line(''),
      ],
      body: jsx('BrBreadcrumbs', [{ text: 'crumbs={crumbs}' }]),
    }),
  props: propTable<BrBreadcrumbsProps>()([
    { name: 'crumbs', type: '{ label, href?, isHome?, active?, onClick? }[]', default: '[]', description: 'Os níveis, do início ao atual.' },
  ]),
}

export default doc
