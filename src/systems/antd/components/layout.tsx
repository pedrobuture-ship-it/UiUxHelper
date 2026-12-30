import { AppstoreOutlined, FileTextOutlined, TeamOutlined } from '@ant-design/icons'
import { Layout, Menu, type LayoutProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const { Header, Sider, Content, Footer } = Layout

const items = [
  { key: 'painel', icon: <AppstoreOutlined />, label: 'Painel' },
  { key: 'clientes', icon: <TeamOutlined />, label: 'Clientes' },
  { key: 'notas', icon: <FileTextOutlined />, label: 'Notas' },
]

const bar = { display: 'flex', alignItems: 'center', height: 40, padding: '0 16px', lineHeight: '40px', color: '#fff' } as const

function Demo({ values: v }: { values: Values }) {
  const [collapsed, setCollapsed] = useState(false)
  const theme = v.theme as 'light' | 'dark'
  const sider = (
    <Sider width={150} theme={theme} collapsible={v.collapsible as boolean} collapsed={v.collapsible ? collapsed : false} onCollapse={setCollapsed}>
      <Menu theme={theme} mode="inline" defaultSelectedKeys={['painel']} items={items} />
    </Sider>
  )
  const content = <Content style={{ padding: 16 }}>Conteúdo da página</Content>
  return (
    <Layout className="an-wide" style={{ height: 250, overflow: 'hidden', borderRadius: 8 }}>
      {v.structure !== 'sider' && <Header style={bar}>Gestão Exemplo</Header>}
      {v.structure === 'top' ? (
        content
      ) : (
        <Layout hasSider>
          {v.right ? content : sider}
          {v.right ? sider : content}
        </Layout>
      )}
      <Footer style={{ padding: '8px 16px', textAlign: 'center' }}>Rodapé</Footer>
    </Layout>
  )
}

const doc: ComponentDoc = {
  controls: [
    select(
      'structure',
      'Estrutura',
      'both',
      [
        ['top', 'Topo, conteúdo e rodapé', 'Sites e telas com pouca navegação.'],
        ['sider', 'Barra lateral', 'Ferramentas em que o menu é a principal referência.'],
        ['both', 'Topo e barra lateral', 'Sistemas com dois níveis de navegação.'],
      ],
      { prop: false },
    ),
    choice('theme', 'Cor da lateral', 'dark', [
      ['dark', 'Escura'],
      ['light', 'Clara'],
    ]),
    bool('collapsible', 'Recolhível'),
    bool('right', 'Lateral à direita', false, { prop: false, hint: 'Basta pôr o Sider depois do Content.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          <code>Layout</code> monta a moldura da página com <code>Header</code>, <code>Sider</code>, <code>Content</code> e{' '}
          <code>Footer</code>, que podem ser aninhados.
        </>
      }
      sections={[
        {
          title: 'Medidas do guia',
          good: { caption: 'Barra superior de 64px; lateral com 200px ou um passo de 8 acima.', node: <p>Lateral: 200 + 8n</p> },
          bad: { caption: 'Larguras sorteadas quebram o alinhamento entre telas.', node: <p>Lateral: 217px</p> },
        },
      ]}
      tips={[
        'Deixe visível a diferença entre o primeiro e o último nível de navegação.',
        'Com a lateral recolhida, o destaque do item atual passa para o pai dele.',
        'Barra superior de páginas de divulgação: 80px; segunda barra: 56px.',
      ]}
    />
  ),
  code: (v) => {
    const sided = v.structure !== 'top'
    const sider = jsx(
      'Sider',
      [{ text: 'width={200}' }, str('theme', v.theme, 'dark'), flag('collapsible', v.collapsible)],
      [line(`<Menu${v.theme === 'dark' ? ' theme="dark"' : ''} mode="inline" items={items} />`, 'theme')],
    )
    const content = lines('<Content style={{ padding: 24 }}>Conteúdo da página</Content>')
    const middle = sided
      ? jsx('Layout', [{ text: 'hasSider' }], v.right ? [...content, ...sider.map((l) => ({ ...l, key: 'right' }))] : [...sider, ...content])
      : content
    return example({
      imports: ['Layout', ...(sided ? ['Menu'] : [])],
      extraImports: [icons(sided && 'AppstoreOutlined', sided && 'FileTextOutlined', sided && 'TeamOutlined')],
      setup: [
        line(`const { ${[v.structure !== 'sider' && 'Header', sided && 'Sider', 'Content', 'Footer'].filter(Boolean).join(', ')} } = Layout`, 'structure'),
        ...(sided
          ? lines(
              'const items = [',
              "  { key: 'painel', icon: <AppstoreOutlined />, label: 'Painel' },",
              "  { key: 'clientes', icon: <TeamOutlined />, label: 'Clientes' },",
              "  { key: 'notas', icon: <FileTextOutlined />, label: 'Notas' },",
              ']',
            )
          : []),
        line(''),
      ],
      body: jsx('Layout', [], [
        ...(v.structure !== 'sider' ? [line('<Header style={{ color: \'#fff\' }}>Gestão Exemplo</Header>', 'structure')] : []),
        ...middle,
        line('<Footer>Rodapé</Footer>'),
      ]),
    })
  },
  props: propTable<LayoutProps & { theme?: string; collapsible?: boolean; collapsed?: boolean; width?: number; collapsedWidth?: number; breakpoint?: string; onCollapse?: unknown; trigger?: unknown }>()([
    { name: 'hasSider', type: 'boolean', default: '—', description: 'Layout: avisa que há um Sider dentro.' },
    { name: 'theme', type: "'light' | 'dark'", default: "'dark'", description: 'Sider: cor.' },
    { name: 'width', type: 'number | string', default: '200', description: 'Sider: largura.' },
    { name: 'collapsible', type: 'boolean', default: 'false', description: 'Sider: mostra o botão de recolher.' },
    { name: 'collapsed', type: 'boolean', default: '—', description: 'Sider: estado controlado.' },
    { name: 'collapsedWidth', type: 'number', default: '80', description: 'Sider: largura recolhida; 0 esconde.' },
    { name: 'breakpoint', type: "'xs' … 'xxxl'", default: '—', description: 'Sider: recolhe sozinho abaixo deste corte.' },
    { name: 'trigger', type: 'ReactNode', default: '—', description: 'Sider: botão próprio; null esconde.' },
    { name: 'onCollapse', type: '(collapsed, type) => void', default: '—', description: 'Sider: avisa quando recolhe.' },
  ]),
}

export default doc
