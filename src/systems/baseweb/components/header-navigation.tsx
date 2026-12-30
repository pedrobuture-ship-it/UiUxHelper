import { Button } from 'baseui/button'
import { ALIGN, HeaderNavigation, StyledNavigationItem, StyledNavigationList } from 'baseui/header-navigation'
import { StyledLink } from 'baseui/link'
import { line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('brand', 'Nome', 'Entregas', { prop: false }),
    choice('align', 'Links ficam', 'right', [['left', 'Esquerda'], ['center', 'Centro'], ['right', 'Direita']], { prop: '$align' }),
    bool('action', 'Botão no fim', true, { prop: false }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%' }}>
      <HeaderNavigation overrides={{}}>
        <StyledNavigationList $align={ALIGN.left}>
          <StyledNavigationItem>{String(values.brand)}</StyledNavigationItem>
        </StyledNavigationList>
        <StyledNavigationList $align={ALIGN[values.align as keyof typeof ALIGN]}>
          <StyledNavigationItem>
            <StyledLink href="#/baseweb/header-navigation">Pedidos</StyledLink>
          </StyledNavigationItem>
          <StyledNavigationItem>
            <StyledLink href="#/baseweb/header-navigation">Lojas</StyledLink>
          </StyledNavigationItem>
        </StyledNavigationList>
        {!!values.action && (
          <StyledNavigationList $align={ALIGN.right}>
            <StyledNavigationItem>
              <Button size="compact">Entrar</Button>
            </StyledNavigationItem>
          </StyledNavigationList>
        )}
      </HeaderNavigation>
    </div>
  ),
  Usage: () => <Usage intro="Peças para montar o cabeçalho do site: listas alinhadas à esquerda, ao centro ou à direita." tips={['Para uma barra pronta, com menu no celular, use App nav bar.', 'Marque o link da página atual com aria-current.']} />,
  code: (v) =>
    example({
      from: 'header-navigation',
      imports: ['ALIGN', 'HeaderNavigation', 'StyledNavigationItem', 'StyledNavigationList'],
      extraImports: [from('link', 'StyledLink'), !!v.action && { key: 'action', text: "import { Button } from 'baseui/button'" }],
      body: [
        line('<HeaderNavigation overrides={{}}>'),
        line('  <StyledNavigationList $align={ALIGN.left}>'),
        { key: 'brand', text: `    <StyledNavigationItem>{${JSON.stringify(v.brand)}}</StyledNavigationItem>` },
        line('  </StyledNavigationList>'),
        { key: 'align', text: `  <StyledNavigationList $align={ALIGN.${v.align}}>` },
        line('    <StyledNavigationItem>'),
        line('      <StyledLink href="/pedidos">Pedidos</StyledLink>'),
        line('    </StyledNavigationItem>'),
        line('  </StyledNavigationList>'),
        ...(v.action
          ? [
              { key: 'action', text: '  <StyledNavigationList $align={ALIGN.right}>' },
              { key: 'action', text: '    <StyledNavigationItem><Button size="compact">Entrar</Button></StyledNavigationItem>' },
              { key: 'action', text: '  </StyledNavigationList>' },
            ]
          : []),
        line('</HeaderNavigation>'),
      ],
    }),
  props: propTable<{ $align?: string; children?: string }>()([
    { name: 'children', type: 'nó', default: '—', description: 'As listas do cabeçalho.' },
    { name: '$align', type: 'ALIGN', default: "'left'", description: 'Em StyledNavigationList: lado da lista.' },
  ]),
}
export default doc
