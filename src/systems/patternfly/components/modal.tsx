import { useState } from 'react'
import { Button, Form, FormGroup, Modal, ModalBody, ModalFooter, ModalHeader, TextInput, type ModalProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { attr, example, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const appendTo = useAppendTo()
  const close = () => setOpen(false)
  const danger = values.kind === 'danger'
  return (
    <>
      <Button variant={danger ? 'danger' : 'primary'} onClick={() => setOpen(true)}>
        {String(values.open ?? (danger ? 'Excluir projeto' : 'Abrir diálogo'))}
      </Button>
      <Modal
        variant={values.size as ModalProps['variant']}
        position={values.top ? 'top' : 'default'}
        isOpen={open}
        onClose={close}
        appendTo={appendTo}
        aria-labelledby="pf-modal-titulo"
        aria-describedby="pf-modal-corpo"
      >
        <ModalHeader title={String(values.title)} titleIconVariant={danger ? 'warning' : undefined} titleScreenReaderText={danger ? 'Atenção:' : undefined} labelId="pf-modal-titulo" />
        <ModalBody id="pf-modal-corpo">
          {String(values.body)}
          {!!values.confirm && (
            <Form onSubmit={(e) => e.preventDefault()}>
              <FormGroup label="Digite pagamentos para confirmar" fieldId="pf-modal-nome">
                <TextInput id="pf-modal-nome" value={typed} onChange={(_, v) => setTyped(v)} />
              </FormGroup>
            </Form>
          )}
        </ModalBody>
        <ModalFooter>
          <Button variant={danger ? 'danger' : 'primary'} isDisabled={!!values.confirm && typed !== 'pagamentos'} onClick={close}>
            {String(values.action)}
          </Button>
          <Button variant="link" onClick={close}>
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Excluir o projeto pagamentos?', { prop: 'title' }),
    txt('body', 'Texto', 'As implantações e os registros serão apagados e não voltam.'),
    txt('action', 'Botão principal', 'Excluir projeto'),
    choice('kind', 'Natureza', 'danger', [['default', 'Comum'], ['danger', 'Destrutiva']]),
    choice('size', 'Largura', 'small', [['small', 'P'], ['medium', 'M'], ['large', 'G'], ['default', 'Total']], { prop: 'variant' }),
    bool('top', 'Alinhado ao topo', false, { prop: 'position' }),
    bool('confirm', 'Exigir digitar o nome', false),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma janela que <b>interrompe</b> para pedir uma decisão ou informação essencial. O resto da página fica bloqueado.
        </>
      }
      sections={[
        {
          title: 'Botões',
          good: { caption: 'O botão diz o que vai acontecer.', node: <span style={{ display: 'flex', gap: 8 }}><Button variant="danger">Excluir projeto</Button><Button variant="link">Cancelar</Button></span> },
          bad: { caption: '“Sim” e “Não” obrigam a reler a pergunta.', node: <span style={{ display: 'flex', gap: 8 }}><Button>Sim</Button><Button variant="secondary">Não</Button></span> },
        },
      ]}
      tips={[
        'Só interrompa quando a informação é decisiva para a tarefa.',
        'Ao confirmar, diga a consequência específica.',
        'Para consequências graves, botão de perigo; dá para exigir que se digite o nome do que será apagado.',
      ]}
    />
  ),
  code: (v) => {
    const danger = v.kind === 'danger'
    return example({
      imports: ['Modal', 'ModalHeader', 'ModalBody', 'ModalFooter', 'Button', ...(v.confirm ? ['TextInput'] : [])],
      extraImports: [useStateImport],
      setup: [state('open', 'false'), ...(v.confirm ? [state('typed', "''")] : []), ...lines('const close = () => setOpen(false)')],
      body: lines(
        '<>',
        [`  <Button${danger ? ' variant="danger"' : ''} onClick={() => setOpen(true)}>Abrir</Button>`, 'kind'],
        ['  <Modal', 'size'],
        [`    variant="${v.size}"`, 'size'],
        !!v.top && ['    position="top"', 'top'],
        '    isOpen={open}',
        '    onClose={close}',
        '    aria-labelledby="titulo"',
        '    aria-describedby="corpo"',
        '  >',
        [`    <ModalHeader title=${attr(v.title)}${danger ? ' titleIconVariant="warning" titleScreenReaderText="Atenção:"' : ''} labelId="titulo" />`, 'title'],
        '    <ModalBody id="corpo">',
        [`      {${JSON.stringify(String(v.body))}}`, 'body'],
        !!v.confirm && ['      <TextInput aria-label="Digite pagamentos para confirmar" value={typed} onChange={(_, value) => setTyped(value)} />', 'confirm'],
        '    </ModalBody>',
        '    <ModalFooter>',
        [`      <Button${danger ? ' variant="danger"' : ''}${v.confirm ? " isDisabled={typed !== 'pagamentos'}" : ''} onClick={close}>{${JSON.stringify(String(v.action))}}</Button>`, 'action'],
        '      <Button variant="link" onClick={close}>Cancelar</Button>',
        '    </ModalFooter>',
        '  </Modal>',
        '</>',
      ),
    })
  },
  props: propTable<ModalProps>()([
    { name: 'isOpen', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'onClose', type: '(event) => void', default: '—', description: 'Mostra o X e trata o Esc.' },
    { name: 'variant', type: "'small' | 'medium' | 'large' | 'default'", default: "'default'", description: 'Largura.' },
    { name: 'position', type: "'default' | 'top'", default: "'default'", description: 'Posição vertical.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura sob medida.' },
    { name: 'appendTo', type: 'HTMLElement | () => HTMLElement', default: 'document.body', description: 'Onde o diálogo é inserido.' },
    { name: 'elementToFocus', type: 'HTMLElement | string', default: '—', description: 'Quem recebe o foco ao abrir.' },
    { name: 'aria-labelledby', type: 'string', default: '—', description: 'Id do título.' },
  ]),
}

export default doc
