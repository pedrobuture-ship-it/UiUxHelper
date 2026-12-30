import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Drawer, DrawerHeader, type DrawerProps } from '@astryxdesign/core/Drawer'
import { jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [isOpen, setOpen] = useState(false)
  return (
    <>
      <Button label="Ver pedido 1041" onClick={() => setOpen(true)} />
      <Drawer isOpen={isOpen} onOpenChange={setOpen} label="Detalhes do pedido" side={values.side as DrawerProps['side']} width={Number(values.width)} hasScrim={values.hasScrim as boolean} purpose={values.purpose as DrawerProps['purpose']}>
        <DrawerHeader title="Pedido 1041" onOpenChange={setOpen} />
        <p>Ana Prado · R$ 189,90 · Pago</p>
      </Drawer>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('side', 'Lado', 'end', [['start', 'Começo'], ['end', 'Fim']]),
    range('width', 'Largura', 400, [260, 560, 20]),
    choice('purpose', 'Como fecha', 'info', [['info', 'Fácil'], ['form', 'Formulário'], ['required', 'Obrigatório']]),
    bool('hasScrim', 'Escurecer o fundo', true, { hint: 'Sem ele, a página continua utilizável.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Drawer é um <b>painel que desliza pela lateral</b>, por cima da página: o detalhe de um item sem perder a lista.</>}
      sections={[
        {
          title: 'Detalhe ou decisão',
          good: { caption: 'Inspecionar a linha clicada de uma tabela.', node: <div>lista │ ▐ detalhes do item</div> },
          bad: { caption: 'Uma confirmação curta é AlertDialog.', node: <div>▐ Tem certeza? [Sim] [Não]</div> },
        },
      ]}
      tips={['Sempre com um jeito visível de fechar (DrawerHeader).', 'Ele cobre o conteúdo; se deve empurrar, use um painel de Layout.', 'Não aninhe gavetas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Drawer', 'DrawerHeader'],
      extraImports: [useStateImport],
      setup: ['const [isOpen, setOpen] = useState(false)', ''],
      body: [
        line('<>'),
        line('  <Button label="Ver pedido" onClick={() => setOpen(true)} />'),
        ...jsx(
          'Drawer',
          [line('isOpen={isOpen}'), line('onOpenChange={setOpen}'), line('label="Detalhes do pedido"'), str('side', v.side, 'end'), num('width', v.width, 400), str('purpose', v.purpose, 'info'), !v.hasScrim && line('hasScrim={false}', 'hasScrim')],
          [line('<DrawerHeader title="Pedido 1041" onOpenChange={setOpen} />'), line('<p>Detalhes</p>')],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<DrawerProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberta.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Pedido de abrir ou fechar.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome do painel.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'side', type: "'start' | 'end'", default: "'end'", description: 'De que lado vem.' },
    { name: 'width', type: 'number | string', default: '400', description: 'Largura no computador.' },
    { name: 'hasScrim', type: 'boolean', default: 'true', description: 'Modal com fundo escurecido.' },
    { name: 'purpose', type: "'info' | 'form' | 'required'", default: "'info'", description: 'Como pode ser dispensada.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço interno.' },
  ]),
}

export default doc
