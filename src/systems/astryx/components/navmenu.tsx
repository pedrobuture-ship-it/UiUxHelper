import { useState } from 'react'
import { NavHeadingMenu, NavHeadingMenuItem, type NavHeadingMenuProps } from '@astryxdesign/core/NavMenu'
import { TopNavHeading } from '@astryxdesign/core/TopNav'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const items = [
  ['Loja Centro', 'Matriz'],
  ['Loja Norte', 'Filial'],
  ['Depósito', 'Só estoque'],
] as const

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState<string>(items[0][0])
  const menu = (
    <NavHeadingMenu size={values.size as Size} aria-label="Trocar de loja">
      {items.map(([label, description]) => (
        <NavHeadingMenuItem key={label} label={label} description={values.description ? description : undefined} isDisabled={label === 'Depósito' && (values.isDisabled as boolean)} onClick={() => setCurrent(label)} />
      ))}
    </NavHeadingMenu>
  )
  return values.where === 'heading' ? <TopNavHeading heading={current} menu={menu} /> : menu
}

const doc: ComponentDoc = {
  controls: [
    choice('where', 'Onde', 'heading', [['heading', 'No cabeçalho', 'Abre ao acionar o título.'], ['open', 'Aberto']], { prop: 'menu' }),
    sizes(),
    bool('description', 'Com descrição', true),
    bool('isDisabled', 'Um item desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>NavHeadingMenu é o <b>menu do título da navegação</b>: troca de conta, loja ou produto.</>}
      sections={[
        {
          title: 'O que entra',
          good: { caption: 'Só destinos irmãos.', node: <NavHeadingMenu aria-label="Contas"><NavHeadingMenuItem label="Conta pessoal" /><NavHeadingMenuItem label="Conta da empresa" /></NavHeadingMenu> },
          bad: { caption: 'Ações soltas, como excluir, pertencem a um DropdownMenu.', node: <NavHeadingMenu aria-label="Ações"><NavHeadingMenuItem label="Excluir conta" /><NavHeadingMenuItem label="Exportar dados" /></NavHeadingMenu> },
        },
      ]}
      tips={['Dentro dele, apenas NavHeadingMenuItem: as setas pulam outros controles.', 'Sozinho, dê um aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.where === 'heading' ? ['NavHeadingMenu', 'NavHeadingMenuItem', 'TopNavHeading'] : ['NavHeadingMenu', 'NavHeadingMenuItem'],
      setup: [
        line('const menu = (', 'where'),
        ...jsx(
          'NavHeadingMenu',
          [str('size', v.size, 'md'), line('aria-label="Trocar de loja"')],
          [
            line(v.description ? '<NavHeadingMenuItem label="Loja Centro" description="Matriz" />' : '<NavHeadingMenuItem label="Loja Centro" />', 'description'),
            line(v.isDisabled ? '<NavHeadingMenuItem label="Depósito" isDisabled />' : '<NavHeadingMenuItem label="Depósito" />', 'isDisabled'),
          ],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line(')'),
        '',
      ],
      body: v.where === 'heading' ? [line('<TopNavHeading heading="Loja Centro" menu={menu} />', 'where')] : [line('menu', 'where')],
    }).map((l) => (l.text.trim() === 'menu' ? { ...l, text: l.text.replace('menu', '<>{menu}</>') } : l)),
  props: propTable<NavHeadingMenuProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'NavHeadingMenuItem: label, description, icon, href, onClick.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Largura mínima e espaçamento.' },
    { name: 'minWidth', type: 'number | string', default: '—', description: 'Largura mínima própria.' },
  ]),
}

export default doc
