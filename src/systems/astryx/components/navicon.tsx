import { Icon } from '@astryxdesign/core/Icon'
import { NavIcon, type NavIconProps } from '@astryxdesign/core/NavIcon'
import { TopNavHeading } from '@astryxdesign/core/TopNav'
import { Boxes, Rocket, ShoppingBag } from 'lucide-react'
import { jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

const icons = { ShoppingBag, Boxes, Rocket }
type Name = keyof typeof icons

const doc: ComponentDoc = {
  controls: [
    choice('icon', 'Ícone', 'ShoppingBag', [['ShoppingBag', 'Sacola'], ['Boxes', 'Caixas'], ['Rocket', 'Foguete']]),
    bool('inHeading', 'Num cabeçalho', true, { hint: 'O lugar de costume: TopNavHeading ou SideNavHeading.' }),
  ],
  Preview: ({ values }) => {
    const mark = <NavIcon icon={<Icon icon={icons[values.icon as Name]} />} />
    return values.inHeading ? <TopNavHeading logo={mark} heading="Loja Exemplo" subheading="Painel" /> : mark
  },
  Usage: () => (
    <Usage
      intro={<>NavIcon é um <b>círculo com a cor de destaque</b> em volta de um ícone, para identificar o produto no cabeçalho da navegação.</>}
      sections={[
        {
          title: 'Enfeite, não botão',
          good: { caption: 'Ao lado do nome do produto.', node: <TopNavHeading logo={<NavIcon icon={<Icon icon={Rocket} />} />} heading="Lançamentos" /> },
          bad: { caption: 'Sozinho como ação: não recebe foco nem clique.', node: <NavIcon icon={<Icon icon="search" />} /> },
        },
      ]}
    />
  ),
  code: (v) => {
    const mark = `<NavIcon icon={<Icon icon={${v.icon}} />} />`
    return example({
      imports: v.inHeading ? ['Icon', 'NavIcon', 'TopNavHeading'] : ['Icon', 'NavIcon'],
      extraImports: [lucide(String(v.icon))],
      body: v.inHeading ? jsx('TopNavHeading', [line(`logo={${mark}}`, 'icon'), line('heading="Loja Exemplo"'), line('subheading="Painel"')]) : [line(mark, 'icon')],
    })
  },
  props: propTable<NavIconProps>()([{ name: 'icon', type: 'ReactNode', default: '—', description: 'Um Icon ou desenho de tamanho parecido.' }]),
}

export default doc
