import { useState } from 'react'
import { Button } from 'baseui/button'
import { Modal, ModalBody, ModalButton, ModalFooter, ModalHeader, type ModalProps } from 'baseui/modal'
import { line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Cancelar viagem</Button>
      <Modal isOpen={open} onClose={close} size={values.size as ModalProps['size']} role={values.role as ModalProps['role']} closeable={values.closeable as boolean} animate={values.animate as boolean}>
        <ModalHeader>{String(values.title)}</ModalHeader>
        <ModalBody>O motorista já está a caminho. Pode haver uma taxa de R$ 7.</ModalBody>
        <ModalFooter>
          <ModalButton kind="tertiary" onClick={close}>Voltar</ModalButton>
          <ModalButton onClick={close}>Cancelar viagem</ModalButton>
        </ModalFooter>
      </Modal>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Cancelar esta viagem?', { prop: false }),
    choice('size', 'Tamanho', 'default', [['default', 'Padrão'], ['auto', 'Do conteúdo'], ['full', 'Tela cheia']]),
    choice('role', 'Papel', 'dialog', [['dialog', 'Diálogo'], ['alertdialog', 'Alerta', 'Pede resposta imediata.']]),
    bool('closeable', 'Pode fechar', true, { hint: 'Botão de fechar, Esc e clique fora.' }),
    bool('animate', 'Animação', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Janela que interrompe a tela para uma decisão ou uma tarefa curta."
      tips={['Título com a pergunta, botões com a resposta.', 'Sempre dê uma saída que não faça nada.', 'Sem closeable, os botões são a única saída: garanta que existam.', 'Para avisos que não pedem resposta, use Banner ou Snackbar.']}
    />
  ),
  code: (v) =>
    example({
      from: 'modal',
      imports: ['Modal', 'ModalBody', 'ModalButton', 'ModalFooter', 'ModalHeader'],
      extraImports: [from('button', 'Button'), useStateImport],
      setup: [state('open', 'false')],
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Abrir</Button>'),
        line('  <Modal'),
        line('    isOpen={open}'),
        line('    onClose={() => setOpen(false)}'),
        ...[
          v.size !== 'default' && { key: 'size', text: `    size="${v.size}"` },
          v.role !== 'dialog' && { key: 'role', text: '    role="alertdialog"' },
          !v.closeable && { key: 'closeable', text: '    closeable={false}' },
          !v.animate && { key: 'animate', text: '    animate={false}' },
        ].filter((l) => !!l),
        line('  >'),
        { key: 'title', text: `    <ModalHeader>{${JSON.stringify(v.title)}}</ModalHeader>` },
        line('    <ModalBody>Pode haver uma taxa.</ModalBody>'),
        line('    <ModalFooter>'),
        line('      <ModalButton onClick={() => setOpen(false)}>Entendi</ModalButton>'),
        line('    </ModalFooter>'),
        line('  </Modal>'),
        line('</>'),
      ],
    }),
  props: propTable<ModalProps>()([
    { name: 'isOpen', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'onClose', type: '({ closeSource }) => void', default: '—', description: 'Pedido para fechar.' },
    { name: 'size', type: 'SIZE ou CSS', default: "'default'", description: 'Largura.' },
    { name: 'role', type: "'dialog' | 'alertdialog'", default: "'dialog'", description: 'Papel de acessibilidade.' },
    { name: 'closeable', type: 'boolean', default: 'true', description: 'Permite fechar por fora.' },
    { name: 'animate', type: 'boolean', default: 'true', description: 'Animação.' },
    { name: 'autoFocus', type: 'boolean', default: 'true', description: 'Foca o primeiro item.' },
    { name: 'mountNode', type: 'HTMLElement', default: '—', description: 'Onde montar.' },
  ]),
}
export default doc
