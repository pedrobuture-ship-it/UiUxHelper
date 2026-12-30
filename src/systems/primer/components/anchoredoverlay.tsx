import { AnchoredOverlay, Button, Text, type AnchoredOverlayProps } from '@primer/react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    <AnchoredOverlay
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      side={values.side as AnchoredOverlayProps['side']}
      align={values.align as AnchoredOverlayProps['align']}
      width="small"
      renderAnchor={(props) => <Button {...props}>Ver autoria</Button>}
      overlayProps={{ role: 'dialog', 'aria-label': 'Autoria' }}
    >
      <div style={{ padding: 16 }}>
        <Text>ana criou este arquivo há 3 dias.</Text>
      </div>
    </AnchoredOverlay>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('side', 'Lado', 'outside-bottom', [['outside-bottom', 'Abaixo'], ['outside-top', 'Acima'], ['outside-right', 'Direita'], ['outside-left', 'Esquerda']]),
    choice('align', 'Alinhamento', 'start', [['start', 'Início'], ['center', 'Centro'], ['end', 'Fim']]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Um overlay preso a um botão, que escolhe a posição para caber na tela." tips={['Para lista de ações, use ActionMenu.', 'Se não couber no lado pedido, ele vai para outro.']} />,
  code: (v) =>
    example({
      imports: ['AnchoredOverlay', 'Button'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [aberto, setAberto] = useState(false)')],
      body: jsx('AnchoredOverlay', [{ text: 'open={aberto}' }, { text: 'onOpen={() => setAberto(true)}' }, { text: 'onClose={() => setAberto(false)}' }, str('side', v.side, 'outside-bottom'), str('align', v.align, 'start'), { text: 'renderAnchor={(props) => <Button {...props}>Ver autoria</Button>}' }], [line('Conteúdo')]),
    }),
  props: propTable<AnchoredOverlayProps>()([
    { name: 'open', type: 'boolean', default: 'obrigatório', description: 'Aberto.' },
    { name: 'onOpen', type: '(gesto) => void', default: '—', description: 'Ao pedir para abrir.' },
    { name: 'onClose', type: '(gesto) => void', default: '—', description: 'Ao pedir para fechar.' },
    { name: 'renderAnchor', type: '(props) => elemento', default: 'obrigatório', description: 'O botão.' },
    { name: 'side', type: "'outside-bottom' | 'outside-top' | …", default: "'outside-bottom'", description: 'Lado preferido.' },
    { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Alinhamento.' },
  ]),
}
export default doc
