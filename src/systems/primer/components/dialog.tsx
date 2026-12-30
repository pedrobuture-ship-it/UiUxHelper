import { Button, Dialog, type DialogProps } from '@primer/react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const position = String(values.position)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>
      {open && (
        <Dialog
          title={String(values.title)}
          subtitle={String(values.subtitle) || undefined}
          width={values.width as DialogProps['width']}
          position={position as 'center' | 'left' | 'right'}
          onClose={close}
          footerButtons={[
            { content: 'Cancelar', onClick: close },
            { content: 'Salvar', buttonType: 'primary', onClick: close },
          ]}
        >
          As alterações valem para todas as pessoas com acesso ao repositório.
        </Dialog>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Salvar alterações?'),
    txt('subtitle', 'Subtítulo', ''),
    choice('width', 'Largura', 'medium', ['small', 'medium', 'large', 'xlarge']),
    choice('position', 'Posição', 'center', [['center', 'Centro'], ['left', 'Painel à esquerda'], ['right', 'Painel à direita']]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Uma camada por cima da página para uma decisão ou tarefa curta. O foco fica preso nela até fechar."
      tips={['O título diz a decisão; o botão repete o verbo.', 'Não empilhe diálogos.', 'Para uma confirmação simples, ConfirmationDialog ou useConfirm.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Dialog'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [open, setOpen] = useState(false)')],
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>'),
        line('  {open && ('),
        ...jsx('Dialog', [str('title', v.title), str('subtitle', v.subtitle, ''), str('width', v.width, 'xlarge'), str('position', v.position, 'center'), { text: 'onClose={() => setOpen(false)}' }, { text: "footerButtons={[{ content: 'Salvar', buttonType: 'primary' }]}" }], [line('Conteúdo do diálogo.')]).map((l) => ({ ...l, text: '    ' + l.text })),
        line('  )}'),
        line('</>'),
      ],
    }),
  props: propTable<DialogProps>()([
    { name: 'title', type: 'ReactNode', default: "'Dialog'", description: 'Título.' },
    { name: 'subtitle', type: 'ReactNode', default: '—', description: 'Linha abaixo do título.' },
    { name: 'onClose', type: "(gesto: 'close-button' | 'escape') => void", default: 'obrigatório', description: 'Ao pedir para fechar.' },
    { name: 'footerButtons', type: '{ content, buttonType, onClick }[]', default: '—', description: 'Botões do rodapé.' },
    { name: 'width', type: "'small' | 'medium' | 'large' | 'xlarge'", default: "'xlarge'", description: 'Largura.' },
    { name: 'height', type: "'small' | 'large' | 'auto'", default: "'auto'", description: 'Altura.' },
    { name: 'position', type: "'center' | 'left' | 'right'", default: "'center'", description: 'No meio ou como painel lateral.' },
    { name: 'role', type: "'dialog' | 'alertdialog'", default: "'dialog'", description: 'alertdialog para avisos críticos.' },
  ]),
}
export default doc
