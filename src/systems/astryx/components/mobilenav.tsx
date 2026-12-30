import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { MobileNav, type MobileNavProps } from '@astryxdesign/core/MobileNav'
import { SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [isOpen, setOpen] = useState(false)
  return (
    <NoNavigation>
      <Button label="Abrir menu" onClick={() => setOpen(true)} />
      <MobileNav isOpen={isOpen} onOpenChange={setOpen} header={String(values.header)} side={values.side as MobileNavProps['side']} width={Number(values.width)} label="Menu principal">
        <SideNavSection title="Loja">
          <SideNavItem label="Início" isSelected href="#" />
          <SideNavItem label="Pedidos" href="#" />
          <SideNavItem label="Clientes" href="#" />
        </SideNavSection>
      </MobileNav>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Menu'),
    choice('side', 'Lado', 'start', [['start', 'Início'], ['end', 'Fim']]),
    range('width', 'Largura', 320, [240, 400, 20]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>MobileNav é a <b>gaveta de navegação</b> para telas estreitas, onde uma barra lateral fixa não cabe.</>}
      sections={[
        {
          title: 'Onde usar',
          good: { caption: 'No celular, com os mesmos itens da SideNav.', node: <div>☰ → gaveta com Início, Pedidos, Clientes</div> },
          bad: { caption: 'No computador, deixe a SideNav sempre visível.', node: <div>☰ numa tela de 1440 px</div> },
        },
      ]}
      tips={['Dentro do AppShell, MobileNavToggle abre a gaveta sozinho.', 'A gaveta cobre a tela toda, com fundo escurecido; Esc fecha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'MobileNav', 'SideNavItem', 'SideNavSection'],
      extraImports: [useStateImport],
      setup: ['const [isOpen, setOpen] = useState(false)', ''],
      body: [
        line('<>'),
        line('  <Button label="Abrir menu" onClick={() => setOpen(true)} />'),
        ...jsx(
          'MobileNav',
          [line('isOpen={isOpen}'), line('onOpenChange={setOpen}'), str('header', v.header), str('side', v.side, 'auto'), num('width', v.width, 320), line('label="Menu principal"')],
          [line('<SideNavSection title="Loja">'), line('  <SideNavItem label="Início" isSelected href="/" />'), line('  <SideNavItem label="Pedidos" href="/pedidos" />'), line('</SideNavSection>')],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<MobileNavProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Gaveta aberta (automático no AppShell).' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Fundo, Esc ou botão de fechar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Em geral SideNavSection e SideNavItem.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Ao lado do botão de fechar.' },
    { name: 'side', type: "'start' | 'end' | 'auto'", default: "'auto'", description: 'Lado de onde sai.' },
    { name: 'width', type: 'number', default: '320', description: 'Largura em px, no máximo 85% da tela.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome do diálogo e da navegação.' },
  ]),
}

export default doc
