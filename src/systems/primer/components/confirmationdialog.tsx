import { Button, ConfirmationDialog, Text, useConfirm, type ConfirmationDialogProps } from '@primer/react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const [answer, setAnswer] = useState('')
  const confirm = useConfirm()
  const options = {
    title: String(values.title),
    confirmButtonContent: 'Excluir',
    cancelButtonContent: 'Cancelar',
    confirmButtonType: values.type as ConfirmationDialogProps['confirmButtonType'],
  }
  const content = 'Os comentários e o histórico serão apagados.'
  const ask = async () => {
    if (!values.hook) return setOpen(true)
    setAnswer((await confirm({ ...options, content })) ? 'Confirmado.' : 'Cancelado.')
  }
  return (
    <>
      <Button onClick={ask}>Excluir issue</Button>
      {answer && <Text>{answer}</Text>}
      {open && (
        <ConfirmationDialog
          {...options}
          onClose={(gesture) => (setOpen(false), setAnswer(gesture === 'confirm' ? 'Confirmado.' : 'Cancelado.'))}
        >
          {content}
        </ConfirmationDialog>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Excluir a issue?'),
    choice('type', 'Botão de confirmar', 'danger', [['normal', 'Normal'], ['primary', 'Principal'], ['danger', 'Perigo']], { prop: 'confirmButtonType' }),
    bool('hook', 'Chamar com useConfirm', false, { prop: false, hint: 'A mesma janela, aberta por uma função que devolve sim ou não.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Pede confirmação antes de algo sério ou sem volta." tips={['Título em forma de pergunta; o botão repete o verbo.', 'Não confirme ações que dá para desfazer.']} />,
  code: (v) =>
    v.hook
      ? example({
          imports: ['Button', 'useConfirm'],
          setup: [
            line('const confirm = useConfirm()'),
            line('const excluir = async () => {'),
            line(`  if (await confirm({ title: ${JSON.stringify(v.title)}, content: 'Sem volta.', confirmButtonType: '${v.type}' })) apagar()`, 'hook'),
            line('}'),
            line('const apagar = () => {}'),
          ],
          body: [line('<Button onClick={excluir}>Excluir issue</Button>')],
        })
      : example({
          imports: ['ConfirmationDialog'],
          body: jsx('ConfirmationDialog', [str('title', v.title), str('type', v.type, 'normal', 'confirmButtonType'), { text: 'confirmButtonContent="Excluir"' }, { text: 'cancelButtonContent="Cancelar"' }, { text: 'onClose={(gesto) => {}}' }], [line('Sem volta.')]),
        }),
  props: propTable<ConfirmationDialogProps>()([
    { name: 'title', type: 'ReactNode', default: 'obrigatório', description: 'Pergunta.' },
    { name: 'onClose', type: "(gesto: 'confirm' | 'cancel' | 'escape' | 'close-button') => void", default: 'obrigatório', description: 'A resposta.' },
    { name: 'confirmButtonContent', type: 'ReactNode', default: "'OK'", description: 'Texto de confirmar.' },
    { name: 'cancelButtonContent', type: 'ReactNode', default: "'Cancel'", description: 'Texto de cancelar.' },
    { name: 'confirmButtonType', type: "'normal' | 'primary' | 'danger'", default: "'normal'", description: 'Ênfase.' },
    { name: 'confirmButtonLoading', type: 'boolean', default: 'false', description: 'Espera na confirmação.' },
    { name: 'width', type: "'small' | 'medium' | 'large' | 'xlarge'", default: "'medium'", description: 'Largura.' },
  ]),
}
export default doc
