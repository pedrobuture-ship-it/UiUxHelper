import { Layout, Menu, type LayoutProps, type TdAsideProps as AsideProps } from 'tdesign-react'
import { jsx, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const { Header, Content, Aside, Footer } = Layout
const { MenuItem } = Menu
const zone = (label: string, background: string) => <div style={{ display: 'grid', placeItems: 'center', height: '100%', minHeight: 36, background }}>{label}</div>

function Frame({ values: v }: { values: Values }) {
  const header = <Header height="44px">{zone('Header', 'var(--td-bg-color-component)')}</Header>
  const aside = v.aside ? (
    <Aside width={`${v.width}px`}>
      <Menu width="100%" defaultValue="1">
        <MenuItem value="1">Resumo</MenuItem>
        <MenuItem value="2">Pedidos</MenuItem>
      </Menu>
    </Aside>
  ) : null
  const content = <Content>{zone('Content', 'var(--td-bg-color-page)')}</Content>
  const footer = v.footer ? <Footer height="36px" style={{ padding: 0 }}>{zone('Footer', 'var(--td-bg-color-secondarycontainer)')}</Footer> : null
  return (
    <div className="td-box" style={{ height: 260 }}>
      {v.nav === 'side' ? (
        <Layout style={{ height: '100%' }}>
          {aside}
          <Layout>{header}{content}{footer}</Layout>
        </Layout>
      ) : (
        <Layout style={{ height: '100%' }}>
          {header}
          {v.nav === 'mixed' ? <Layout>{aside}<Layout>{content}{footer}</Layout></Layout> : <>{content}{footer}</>}
        </Layout>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('nav', 'Navegação', 'mixed', [
      ['top', 'No topo', 'Aproveita a largura; bom para pouca hierarquia.'],
      ['side', 'Lateral', 'Troca rápida entre páginas em hierarquias fundas.'],
      ['mixed', 'Mista', 'Topo e lateral, para arquiteturas complexas.'],
    ], { prop: false }),
    bool('aside', 'Barra lateral', true, { prop: 'Aside', hint: 'Na navegação "No topo" ela não aparece.' }),
    range('width', 'Largura da lateral (px)', 160, [64, 232, 8], { prop: 'Aside.width', hint: 'A diretriz usa 232px aberta e 64px recolhida.' }),
    bool('footer', 'Rodapé', true, { prop: 'Footer' }),
  ],
  Preview: ({ values }) => <Frame values={values} />,
  Usage: () => (
    <Usage
      intro={<>Layout divide a página em <b>Header, Aside, Content e Footer</b>.</>}
      sections={[
        {
          title: 'Conteúdo com largura sob controle',
          good: { caption: 'Limite a largura do conteúdo em telas muito largas.', node: <p>Content com max-width</p> },
          bad: { caption: 'Linhas de texto atravessando um monitor inteiro cansam a leitura.', node: <p>Content esticado sem limite</p> },
        },
      ]}
      tips={['Fixe o topo se ele tiver funções importantes, e a lateral se o conteúdo for muito alto.', 'Abaixo de 992px a diretriz recolhe a lateral.']}
    />
  ),
  code: (v) => {
    const aside = !!v.aside && v.nav !== 'top'
    const asideLine: [string, string] = [`<Aside width="${v.width}px">…</Aside>`, 'width']
    const footer: [string, string] | false = !!v.footer && ['<Footer>…</Footer>', 'footer']
    const pad = (l: [string, string] | false, n: number): [string, string] | false => l && [' '.repeat(n) + l[0], l[1]]
    const body =
      v.nav === 'side'
        ? lines(['<Layout>', 'nav'], aside && pad(asideLine, 2), '  <Layout>', '    <Header>…</Header>', '    <Content>…</Content>', pad(footer, 4), '  </Layout>', '</Layout>')
        : v.nav === 'mixed' && aside
          ? lines('<Layout>', ['  <Header>…</Header>', 'nav'], '  <Layout>', pad(asideLine, 4), '    <Layout>', '      <Content>…</Content>', pad(footer, 6), '    </Layout>', '  </Layout>', '</Layout>')
          : lines('<Layout>', ['  <Header>…</Header>', 'nav'], '  <Content>…</Content>', pad(footer, 2), '</Layout>')
    return example({ imports: ['Layout'], setup: [{ text: 'const { Header, Content, Aside, Footer } = Layout' }], body: body.length ? body : jsx('Layout') })
  },
  props: propTable<LayoutProps & AsideProps>()([
    { name: 'direction', type: "'vertical' | 'horizontal'", default: '—', description: 'Layout: direção; com Aside ele vira horizontal sozinho.' },
    { name: 'width', type: 'string', default: "''", description: 'Aside: largura.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Header, Content, Aside, Footer ou outro Layout.' },
  ]),
}

export default doc
