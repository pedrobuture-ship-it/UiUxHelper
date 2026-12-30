import { OverflowMenu as CarbonOverflowMenu, OverflowMenuItem } from '@carbon/react'
import type { ComponentType, ReactNode } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

// O tipo publicado do pacote não declara estas props, que o componente aceita.
interface Props {
  'aria-label'?: string
  iconDescription?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  direction?: 'top' | 'bottom'
  flipped?: boolean
  children?: ReactNode
}
const OverflowMenu = CarbonOverflowMenu as unknown as ComponentType<Props>

const doc: ComponentDoc = {
  controls: [choice('size', 'Tamanho', 'md', ['xs', 'sm', 'md', 'lg']), choice('direction', 'Abre', 'bottom', [['bottom', 'Abaixo'], ['top', 'Acima']]), bool('flipped', 'Alinhado à direita', false)],
  Preview: ({ values }) => (
    <OverflowMenu aria-label="Ações do pedido" iconDescription="Ações" size={values.size as Props['size']} direction={values.direction as 'top'} flipped={values.flipped as boolean}>
      <OverflowMenuItem itemText="Editar" />
      <OverflowMenuItem itemText="Duplicar" />
      <OverflowMenuItem itemText="Excluir" isDelete hasDivider />
    </OverflowMenu>
  ),
  Usage: () => <Usage intro="Os três pontos: ações secundárias de um item, onde não cabe mostrá-las." tips={['A ação mais usada fica visível, fora do menu.', 'Menos de três ações? Mostre botões de ícone.']} />,
  code: (v) => example({ imports: ['OverflowMenu', 'OverflowMenuItem'], body: jsx('OverflowMenu', [{ text: 'aria-label="Ações"' }, str('size', v.size, 'md'), str('direction', v.direction, 'bottom'), flag('flipped', v.flipped)], [line('<OverflowMenuItem itemText="Editar" />'), line('<OverflowMenuItem itemText="Excluir" isDelete hasDivider />')]) }),
  props: propTable<Props>()([
    { name: 'aria-label', type: 'string', default: "'Options'", description: 'Nome do botão.' },
    { name: 'iconDescription', type: 'string', default: "'Options'", description: 'Texto da dica.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho do botão.' },
    { name: 'direction', type: "'top' | 'bottom'", default: "'bottom'", description: 'Para onde abre.' },
    { name: 'flipped', type: 'boolean', default: 'false', description: 'Alinha à direita do botão.' },
  ]),
}
export default doc
