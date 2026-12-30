import { Button, ButtonGroup, IconButton, type ButtonProps } from '@primer/react'
import { TriangleDownIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('split', 'Botão dividido', false, { hint: 'Ação principal com uma seta para as alternativas.' }),
  ],
  Preview: ({ values }) => {
    const size = values.size as ButtonProps['size']
    return values.split ? (
      <ButtonGroup>
        <Button size={size}>Mesclar</Button>
        <IconButton size={size} icon={TriangleDownIcon} aria-label="Outras formas de mesclar" />
      </ButtonGroup>
    ) : (
      <ButtonGroup>
        {['Dia', 'Semana', 'Mês'].map((label) => (
          <Button key={label} size={size}>{label}</Button>
        ))}
      </ButtonGroup>
    )
  },
  Usage: () => <Usage intro="Junta botões relacionados numa peça só." tips={['Para escolher uma entre várias visões, use SegmentedControl, que marca a escolhida.', 'No máximo poucos botões; o resto vai para um menu.']} />,
  code: (v) => {
    const size = v.size === 'medium' ? '' : ` size="${v.size}"`
    return example({
      imports: v.split ? ['Button', 'ButtonGroup', 'IconButton'] : ['Button', 'ButtonGroup'],
      extraImports: [icons('split', v.split, 'TriangleDownIcon')],
      body: jsx('ButtonGroup', [], v.split
        ? [line(`<Button${size}>Mesclar</Button>`, 'size'), line(`<IconButton${size} icon={TriangleDownIcon} aria-label="Outras formas de mesclar" />`, 'split')]
        : ['Dia', 'Semana', 'Mês'].map((label) => line(`<Button${size}>${label}</Button>`, 'size'))),
    })
  },
  props: propTable<ComponentProps<typeof ButtonGroup>>()([
    { name: 'role', type: 'string', default: '—', description: "Use 'toolbar' para navegar com as setas." },
    { name: 'children', type: 'botões', default: '—', description: 'Button ou IconButton.' },
  ]),
}
export default doc
