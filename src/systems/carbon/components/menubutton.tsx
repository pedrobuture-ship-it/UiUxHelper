import { MenuButton, MenuItem, MenuItemDivider, type MenuButtonProps } from '@carbon/react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useCarbon } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const { root } = useCarbon()
  return (
    <MenuButton label={String(values.label)} kind={values.kind as MenuButtonProps['kind']} size={values.size as MenuButtonProps['size']} disabled={values.disabled as boolean} menuTarget={root ?? undefined}>
      <MenuItem label="Novo arquivo" />
      <MenuItem label="Nova pasta" />
      <MenuItemDivider />
      <MenuItem label="Importar" />
    </MenuButton>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Criar'),
    choice('kind', 'Tipo', 'primary', ['primary', 'tertiary', 'ghost']),
    choice('size', 'Tamanho', 'lg', ['sm', 'md', 'lg']),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Um botão que abre uma lista de ações do mesmo nível. Nenhuma delas é 'a principal'."
      sections={[
        {
          title: 'Quando usar',
          good: { caption: 'Várias formas de criar, todas com o mesmo peso.', node: <Demo values={{ label: 'Criar', kind: 'tertiary', size: 'md' }} /> },
          bad: { caption: 'Não serve para escolher um valor: para isso, Dropdown ou Select.', node: <Demo values={{ label: 'Escolha o estado', kind: 'tertiary', size: 'md' }} /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['MenuButton', 'MenuItem'],
      body: jsx('MenuButton', [str('label', v.label), str('kind', v.kind, 'primary'), str('size', v.size, 'lg'), flag('disabled', v.disabled)], [line('<MenuItem label="Novo arquivo" />'), line('<MenuItem label="Nova pasta" />')]),
    }),
  props: propTable<MenuButtonProps>()([
    { name: 'label', type: 'string', default: 'obrigatório', description: 'Texto do botão.' },
    { name: 'kind', type: "'primary' | 'tertiary' | 'ghost'", default: "'primary'", description: 'Ênfase.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'lg'", description: 'Altura.' },
    { name: 'menuAlignment', type: 'string', default: "'bottom'", description: 'Onde o menu abre.' },
    { name: 'menuTarget', type: 'Element', default: 'document.body', description: 'Onde o menu é montado.' },
  ]),
}
export default doc
