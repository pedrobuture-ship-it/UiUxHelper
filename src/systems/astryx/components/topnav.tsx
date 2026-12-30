import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { NavIcon } from '@astryxdesign/core/NavIcon'
import { TopNav, TopNavHeading, TopNavItem, TopNavMenu, type TopNavProps } from '@astryxdesign/core/TopNav'
import { ShoppingBag } from 'lucide-react'
import { jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState('Início')
  const nav = (
    <>
      {['Início', 'Pedidos'].map((label) => (
        <TopNavItem key={label} label={label} isSelected={page === label} onClick={() => setPage(label)} />
      ))}
      {values.menu && <TopNavMenu label="Ajuda" items={[{ title: 'Guia', description: 'Primeiros passos', href: '#' }, { title: 'Suporte', description: 'Fale com a equipe', href: '#' }]} />}
    </>
  )
  return (
    <NoNavigation className="ax-box">
      <div style={{ minHeight: 220 }}>
        <TopNav
          label="Principal"
          heading={<TopNavHeading heading="Loja" logo={values.logo ? <NavIcon icon={<Icon icon={ShoppingBag} />} /> : undefined} />}
          startContent={values.align === 'start' ? nav : undefined}
          centerContent={values.align === 'center' ? nav : undefined}
          endContent={values.endContent ? <Button label="Entrar" size="sm" /> : undefined}
        />
        <div style={{ padding: 16 }}>{page}</div>
      </div>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('align', 'Navegação', 'start', [['start', 'No começo'], ['center', 'No centro']], { prop: 'centerContent' }),
    bool('logo', 'Marca', true),
    bool('menu', 'Um item com menu', false, { prop: 'TopNavMenu' }),
    bool('endContent', 'Ação no fim', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>TopNav é a <b>barra do topo</b> do produto, para poucos destinos sempre à vista, busca e conta.</>}
      sections={[
        {
          title: 'Quantos itens',
          good: { caption: 'Até cinco; o resto vai para a SideNav.', node: <NoNavigation><TopNav label="Exemplo certo" heading={<TopNavHeading heading="App" />} startContent={<><TopNavItem label="Início" isSelected /><TopNavItem label="Projetos" /></>} /></NoNavigation> },
          bad: { caption: 'Filtros de conteúdo disfarçados de navegação.', node: <NoNavigation><TopNav label="Exemplo errado" startContent={<><TopNavItem label="Abertos" /><TopNavItem label="Fechados" /><TopNavItem label="Meus" /></>} /></NoNavigation> },
        },
      ]}
      tips={['No layout estreito do AppShell, os itens vão para a gaveta.', 'Menus com um nível só.']}
    />
  ),
  code: (v) => {
    const slot = v.align === 'center' ? 'centerContent' : 'startContent'
    return example({
      imports: ['TopNav', 'TopNavHeading', 'TopNavItem', ...(v.menu ? ['TopNavMenu'] : []), ...(v.endContent ? ['Button'] : [])],
      body: jsx('TopNav', [
        line('label="Principal"'),
        line('heading={<TopNavHeading heading="Loja" />}', 'logo'),
        line(`${slot}={`, 'align'),
        line('  <>'),
        line('    <TopNavItem label="Início" isSelected href="/" />'),
        line('    <TopNavItem label="Pedidos" href="/pedidos" />'),
        !!v.menu && line("    <TopNavMenu label=\"Ajuda\" items={[{ title: 'Guia', href: '/guia' }]} />", 'menu'),
        line('  </>'),
        line('}'),
        !!v.endContent && line('endContent={<Button label="Entrar" size="sm" />}', 'endContent'),
      ]),
    })
  },
  props: propTable<TopNavProps>()([
    { name: 'heading', type: 'ReactNode', default: '—', description: 'Marca, em geral TopNavHeading.' },
    { name: 'startContent', type: 'ReactNode', default: '—', description: 'Itens depois da marca.' },
    { name: 'centerContent', type: 'ReactNode', default: '—', description: 'Conteúdo centralizado.' },
    { name: 'endContent', type: 'ReactNode', default: '—', description: 'Busca, ícones, conta.' },
    { name: 'label', type: 'string', default: "'Top navigation'", description: 'Nome da região de navegação.' },
  ]),
}

export default doc
