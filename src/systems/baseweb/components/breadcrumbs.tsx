import { Breadcrumbs, type BreadcrumbsProps } from 'baseui/breadcrumbs'
import { StyledLink } from 'baseui/link'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const doc: ComponentDoc = {
  controls: [txt('current', 'Página atual', 'Recibo', { prop: 'children' }), bool('showTrailingSeparator', 'Seta no fim')],
  Preview: ({ values }) => (
    <Breadcrumbs showTrailingSeparator={values.showTrailingSeparator as boolean}>
      <StyledLink href="#/baseweb/breadcrumbs">Conta</StyledLink>
      <StyledLink href="#/baseweb/breadcrumbs">Viagens</StyledLink>
      <span aria-current="page">{String(values.current)}</span>
    </Breadcrumbs>
  ),
  Usage: () => <Usage intro="Trilha que mostra onde a página está e permite subir de nível." tips={['A página atual é o último item e não é link.', 'Mostra a hierarquia, e não o histórico de navegação.']} />,
  code: (v) =>
    example({
      from: 'breadcrumbs',
      imports: ['Breadcrumbs'],
      extraImports: [from('link', 'StyledLink')],
      body: [
        { key: 'showTrailingSeparator', text: v.showTrailingSeparator ? '<Breadcrumbs showTrailingSeparator>' : '<Breadcrumbs>' },
        line('  <StyledLink href="/conta">Conta</StyledLink>'),
        line('  <StyledLink href="/viagens">Viagens</StyledLink>'),
        { key: 'current', text: `  <span aria-current="page">{${JSON.stringify(v.current)}}</span>` },
        line('</Breadcrumbs>'),
      ],
    }),
  props: propTable<BreadcrumbsProps>()([
    { name: 'children', type: 'nó', default: '—', description: 'Links e página atual.' },
    { name: 'showTrailingSeparator', type: 'boolean', default: 'false', description: 'Separador depois do último.' },
  ]),
}
export default doc
