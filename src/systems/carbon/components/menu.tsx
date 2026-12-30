import { Menu, MenuItem, MenuItemDivider, MenuItemRadioGroup, MenuItemSelectable, type MenuProps } from '@carbon/react'
import { Copy, TrashCan } from '@carbon/icons-react'
import { useState, type MouseEvent } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useCarbon } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const { root } = useCarbon()
  const [at, setAt] = useState<{ x: number; y: number }>()
  const [order, setOrder] = useState('Nome')
  const open = (e: MouseEvent) => {
    e.preventDefault()
    setAt({ x: e.clientX, y: e.clientY })
  }
  return (
    <>
      <div className="demo" onContextMenu={open} style={{ padding: '32px 40px' }}>
        Clique aqui com o botão direito
      </div>
      {root && (
        <Menu label="Arquivo" open={!!at} x={at?.x ?? 0} y={at?.y ?? 0} size={values.size as MenuProps['size']} target={root} onClose={() => setAt(undefined)} mode={values.selectable ? 'full' : 'basic'}>
          <MenuItem label="Duplicar" shortcut="⌘D" renderIcon={values.icons ? Copy : undefined} />
          {values.selectable ? <MenuItemSelectable label="Fixar no topo" /> : <></>}
          {values.selectable ? <MenuItemRadioGroup label="Ordenar por" items={['Nome', 'Data']} selectedItem={order} onChange={(v) => setOrder(String(v))} /> : <></>}
          <MenuItemDivider />
          <MenuItem label="Excluir" kind="danger" renderIcon={values.icons ? TrashCan : undefined} />
        </Menu>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [choice('size', 'Altura', 'sm', ['xs', 'sm', 'md', 'lg']), bool('icons', 'Ícones', true, { prop: 'renderIcon' }), bool('selectable', 'Itens marcáveis', false, { prop: false })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="A lista de ações em si, para menus de contexto. Para um menu preso a um botão, use MenuButton, ComboButton ou OverflowMenu." tips={['Toda ação do menu de contexto também precisa estar visível em outro lugar.', 'Separe e pinte de perigo o que apaga.']} />,
  code: (v) =>
    example({
      imports: ['Menu', 'MenuItem', 'MenuItemDivider'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [open, setOpen] = useState(false)')],
      body: jsx('Menu', [{ text: 'label="Arquivo"' }, { text: 'open={open}' }, str('size', v.size, 'sm'), { text: 'onClose={() => setOpen(false)}' }], [line('<MenuItem label="Duplicar" />'), line('<MenuItemDivider />'), line('<MenuItem label="Excluir" kind="danger" />')]),
    }),
  props: propTable<MenuProps>()([
    { name: 'label', type: 'string', default: 'obrigatório', description: 'Nome do menu.' },
    { name: 'open', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'x', type: 'number | [number, number]', default: '0', description: 'Posição horizontal.' },
    { name: 'y', type: 'number | [number, number]', default: '0', description: 'Posição vertical.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'sm'", description: 'Altura dos itens.' },
    { name: 'target', type: 'Element', default: 'document.body', description: 'Onde é montado.' },
    { name: 'onClose', type: '() => void', default: '—', description: 'Ao fechar.' },
  ]),
}
export default doc
