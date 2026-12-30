import {
  Button,
  Menu,
  MenuDivider,
  MenuItem,
  MenuItemCheckbox,
  MenuList,
  MenuPopover,
  MenuTrigger,
  type MenuProps,
} from '@fluentui/react-components'
import { CopyRegular, DeleteRegular, EditRegular } from '@fluentui/react-icons'
import { bool, choice } from '../../controls'
import { example, flag, iconImport, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const doc: ComponentDoc = {
  controls: [
    bool('icons', 'Ícones', true, { prop: 'icon' }),
    bool('checkable', 'Item marcável', false, { prop: false, hint: 'Usa MenuItemCheckbox para ligar e desligar algo.' }),
    bool('openOnHover', 'Abrir ao passar o mouse'),
    choice('positioning', 'Posição', 'below-start', [['below-start', 'Embaixo'], ['above-start', 'Em cima'], ['after-top', 'Ao lado']]),
  ],

  Preview: ({ values }) => (
    <Menu openOnHover={values.openOnHover as boolean} positioning={values.positioning as MenuProps['positioning']}>
      <MenuTrigger disableButtonEnhancement>
        <Button>Ações</Button>
      </MenuTrigger>
      <MenuPopover>
        <MenuList>
          <MenuItem icon={values.icons ? <EditRegular /> : undefined}>Editar</MenuItem>
          <MenuItem icon={values.icons ? <CopyRegular /> : undefined}>Duplicar</MenuItem>
          {values.checkable && (
            <MenuItemCheckbox name="opcoes" value="aviso">
              Avisar o cliente
            </MenuItemCheckbox>
          )}
          <MenuDivider />
          <MenuItem icon={values.icons ? <DeleteRegular /> : undefined}>Excluir</MenuItem>
        </MenuList>
      </MenuPopover>
    </Menu>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Uma lista temporária de <b>ações ou destinos</b> que não precisam ficar sempre à vista. Para escolher um
          valor de formulário, use <b>Select</b>, <b>Dropdown</b> ou <b>Combobox</b>.
        </>
      }
      tips={[
        'Comece os itens com verbos: "Editar", "Duplicar".',
        'Ações perigosas por último, separadas.',
        'Evite submenus dentro de submenus.',
      ]}
    />
  ),

  code: (v) => {
    const icon = (name: string) => (v.icons ? ` icon={<${name} />}` : '')
    const key = v.icons ? 'icons' : undefined
    return example({
      imports: ['Button', 'Menu', 'MenuDivider', 'MenuItem', ...(v.checkable ? ['MenuItemCheckbox'] : []), 'MenuList', 'MenuPopover', 'MenuTrigger'],
      extraImports: [iconImport('icons', v.icons, 'CopyRegular', 'DeleteRegular', 'EditRegular')],
      body: jsx(
        'Menu',
        [flag('openOnHover', v.openOnHover), str('positioning', v.positioning, 'below-start')],
        [
          line('<MenuTrigger disableButtonEnhancement>'),
          line('  <Button>Ações</Button>'),
          line('</MenuTrigger>'),
          line('<MenuPopover>'),
          line('  <MenuList>'),
          line(`    <MenuItem${icon('EditRegular')}>Editar</MenuItem>`, key),
          line(`    <MenuItem${icon('CopyRegular')}>Duplicar</MenuItem>`, key),
          ...(v.checkable ? [line('    <MenuItemCheckbox name="opcoes" value="aviso">Avisar o cliente</MenuItemCheckbox>', 'checkable')] : []),
          line('    <MenuDivider />'),
          line(`    <MenuItem${icon('DeleteRegular')}>Excluir</MenuItem>`, key),
          line('  </MenuList>'),
          line('</MenuPopover>'),
        ],
      ),
    })
  },

  props: propTable<MenuProps>()([
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto, quando controlado.' },
    { name: 'openOnHover', type: 'boolean', default: 'false (true em submenu)', description: 'Abre ao passar o mouse.' },
    { name: 'openOnContext', type: 'boolean', default: 'false', description: 'Abre com o botão direito.' },
    { name: 'positioning', type: 'string | object', default: '—', description: 'Onde o menu aparece.' },
    { name: 'checkedValues', type: 'Record<string, string[]>', default: '—', description: 'Itens marcados, por nome.' },
    { name: 'onOpenChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
  ]),
}

export default doc
