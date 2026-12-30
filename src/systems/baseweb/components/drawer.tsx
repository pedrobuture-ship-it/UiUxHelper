import { useState } from 'react'
import { Button } from 'baseui/button'
import { Drawer, type DrawerProps } from 'baseui/drawer'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Filtrar viagens</Button>
      <Drawer isOpen={open} onClose={() => setOpen(false)} autoFocus anchor={values.anchor as DrawerProps['anchor']} size={values.size as DrawerProps['size']} showBackdrop={values.showBackdrop as boolean} animate={values.animate as boolean}>
        <h3>Filtros</h3>
        <p>Período, cidade e forma de pagamento.</p>
        <Button onClick={() => setOpen(false)}>Aplicar</Button>
      </Drawer>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('anchor', 'Lado', 'right', [['left', 'Esquerda'], ['right', 'Direita'], ['top', 'Topo'], ['bottom', 'Base']]),
    choice('size', 'Tamanho', 'default', [['default', 'Padrão'], ['auto', 'Do conteúdo'], ['full', 'Inteira']]),
    bool('showBackdrop', 'Escurecer o fundo', true),
    bool('animate', 'Animação', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Painel que entra por um dos lados, para filtros, detalhes ou uma edição rápida." tips={['A pessoa continua vendo de onde veio.', 'No celular, prefira a base.', 'Para uma decisão curta, use Modal ou Dialog.']} />,
  code: (v) =>
    example({
      from: 'drawer',
      imports: ['Drawer'],
      extraImports: [from('button', 'Button'), useStateImport],
      setup: [state('open', 'false')],
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Filtrar</Button>'),
        line('  <Drawer'),
        line('    isOpen={open}'),
        line('    autoFocus'),
        line('    onClose={() => setOpen(false)}'),
        ...[
          v.anchor !== 'right' && { key: 'anchor', text: `    anchor="${v.anchor}"` },
          v.size !== 'default' && { key: 'size', text: `    size="${v.size}"` },
          !v.showBackdrop && { key: 'showBackdrop', text: '    showBackdrop={false}' },
          !v.animate && { key: 'animate', text: '    animate={false}' },
        ].filter((l) => !!l),
        line('  >'),
        line('    Período, cidade e forma de pagamento.'),
        line('  </Drawer>'),
        line('</>'),
      ],
    }),
  props: propTable<DrawerProps>()([
    { name: 'isOpen', type: 'boolean', default: 'false', description: 'Aberta.' },
    { name: 'onClose', type: '({ closeSource }) => void', default: '—', description: 'Pedido para fechar.' },
    { name: 'anchor', type: 'ANCHOR', default: "'right'", description: 'Lado.' },
    { name: 'size', type: 'SIZE ou CSS', default: "'default'", description: 'Largura ou altura.' },
    { name: 'showBackdrop', type: 'boolean', default: 'true', description: 'Fundo escurecido.' },
    { name: 'closeable', type: 'boolean', default: 'true', description: 'Botão de fechar, Esc e clique fora.' },
    { name: 'autoFocus', type: 'boolean', default: 'true', description: 'Foca a gaveta ao abrir.' },
  ]),
}
export default doc
