import { Button, Heading, Popover, Text } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Popover>

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <Button onClick={() => setOpen(!open)}>{open ? 'Esconder dica' : 'Mostrar dica'}</Button>
      <Popover relative open={open} caret={values.caret as Props['caret']}>
        <Popover.Content>
          <Heading as="h3" variant="small">Novo: filtros salvos</Heading>
          <Text as="p">Guarde uma busca para reusar depois.</Text>
          <Button size="small" onClick={() => setOpen(false)}>Entendi</Button>
        </Popover.Content>
      </Popover>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [choice('caret', 'Seta', 'top', ['top', 'bottom', 'left', 'right', 'top-left', 'top-right', 'bottom-left', 'bottom-right'])],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Um balão com seta que aponta para algo, muito usado para apresentar uma novidade." tips={['Sempre com uma forma de dispensar.', 'Um de cada vez.', 'Para uma dica curta ao passar o mouse, use Tooltip.']} />,
  code: (v) =>
    example({
      imports: ['Popover'],
      body: jsx('Popover', [{ text: 'open' }, { text: 'relative' }, str('caret', v.caret, 'top')], [line('<Popover.Content>Guarde uma busca para reusar depois.</Popover.Content>')]),
    }),
  props: propTable<Props>()([
    { name: 'open', type: 'boolean', default: 'false', description: 'Visível.' },
    { name: 'caret', type: "'top' | 'bottom' | 'left' | 'right' | …", default: "'top'", description: 'Posição da seta.' },
    { name: 'relative', type: 'boolean', default: 'false', description: 'Fica no fluxo, sem posição absoluta.' },
  ]),
}
export default doc
