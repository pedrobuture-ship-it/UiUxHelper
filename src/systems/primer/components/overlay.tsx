import { Button, Overlay, Text, type OverlayProps } from '@primer/react'
import { useRef, useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button ref={button} onClick={() => setOpen(!open)}>Abrir overlay</Button>
      {open && (
        <Overlay
          role="dialog"
          aria-label="Exemplo de overlay"
          returnFocusRef={button}
          ignoreClickRefs={[button]}
          onEscape={() => setOpen(false)}
          onClickOutside={() => setOpen(false)}
          width={values.width as OverlayProps['width']}
          top={72}
          left={24}
        >
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <Text>Fecha com Esc ou clicando fora.</Text>
            <Button size="small" onClick={() => setOpen(false)}>Fechar</Button>
          </div>
        </Overlay>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [choice('width', 'Largura', 'small', ['small', 'medium', 'auto'])],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="A camada flutuante crua, com gestão de foco, Esc e clique fora. Menus e painéis são feitos sobre ela." tips={['A posição é sua (top e left); para prender a um botão, use AnchoredOverlay.', 'Antes de usar direto, veja se ActionMenu, Dialog ou AnchoredOverlay já resolvem.', 'Dê um role e um nome ao conteúdo.']} />,
  code: (v) =>
    example({
      imports: ['Overlay'],
      setup: [line('const botao = useRef<HTMLButtonElement>(null)')],
      extraImports: [{ text: "import { useRef } from 'react'" }],
      body: jsx('Overlay', [{ text: 'returnFocusRef={botao}' }, { text: 'onEscape={() => {}}' }, { text: 'onClickOutside={() => {}}' }, str('width', v.width, 'auto'), { text: 'top={72}' }, { text: 'left={24}' }], [line('Conteúdo')]),
    }),
  props: propTable<OverlayProps>()([
    { name: 'returnFocusRef', type: 'ref', default: 'obrigatório', description: 'Para onde o foco volta.' },
    { name: 'onEscape', type: '(evento) => void', default: 'obrigatório', description: 'Ao apertar Esc.' },
    { name: 'onClickOutside', type: '(evento) => void', default: 'obrigatório', description: 'Ao clicar fora.' },
    { name: 'width', type: "'small' | 'medium' | 'large' | 'auto' | …", default: "'auto'", description: 'Largura.' },
    { name: 'top', type: 'number', default: '—', description: 'Distância do topo.' },
    { name: 'left', type: 'number', default: '—', description: 'Distância da esquerda.' },
    { name: 'height', type: "'small' | 'medium' | 'auto' | …", default: "'auto'", description: 'Altura.' },
  ]),
}
export default doc
