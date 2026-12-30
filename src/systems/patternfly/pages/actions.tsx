import { Button, Flex, Form, FormGroup, Modal, ModalBody, ModalFooter, ModalHeader, TextInput } from '@patternfly/react-core'
import { useState } from 'react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { useAppendTo } from '../context'

function Page() {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState('')
  const appendTo = useAppendTo()
  const name = 'loja-online'
  const close = () => {
    setOpen(false)
    setTyped('')
  }

  return (
    <>
      <p>
        <b>Ação</b> é tudo o que a pessoa dispara ao clicar ou escolher: botão, cartão clicável, ícone ou item de menu.
      </p>

      <Section title="Onde colocar">
        <Cards
          items={[
            { title: 'Do componente', text: 'Dentro dele. O que mexe numa tabela ou visão em cartões vai na barra de ferramentas.' },
            { title: 'Da página', text: 'No alto à direita, junto do título; nunca na barra de ferramentas.' },
            { title: 'Uma só', text: 'Botão primário se é o que se quer que façam; senão, secundário.' },
            { title: 'Várias', text: 'Num menu suspenso.' },
          ]}
        />
      </Section>

      <Section title="Excluir não é remover">
        <Table
          head={['', 'Excluir', 'Remover']}
          rows={[
            ['O que faz', 'Destrói a informação.', 'Tira de um lugar; dá para pôr de volta.'],
            ['Ícone', 'Lixeira.', 'Círculo com menos.'],
            ['Confirmação', 'Diálogo que pede o nome.', 'Em geral não precisa.'],
            ['Botão que confirma', 'Vermelho (perigo).', 'Primário, sem pedir texto.'],
          ]}
        />
      </Section>

      <Section title="Experimentar a exclusão">
        <p>O botão que abre é discreto; o vermelho fica no diálogo, que é onde a exclusão acontece.</p>
        <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
          <Button variant="secondary" onClick={() => (setDone(''), setOpen(true))}>
            Excluir projeto
          </Button>
          <span role="status">{done}</span>
        </Flex>
        <Modal isOpen={open} onClose={close} variant="small" aria-labelledby="pf-acoes-titulo" appendTo={appendTo}>
          <ModalHeader title={`Excluir ${name}?`} titleIconVariant="warning" titleScreenReaderText="Atenção:" labelId="pf-acoes-titulo" />
          <ModalBody>
            <p>O projeto e tudo o que há nele serão apagados de vez.</p>
            <Form onSubmit={(e) => e.preventDefault()}>
              <FormGroup label={`Digite ${name} para confirmar`} fieldId="pf-acoes-nome">
                <TextInput id="pf-acoes-nome" value={typed} onChange={(_, v) => setTyped(v)} />
              </FormGroup>
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button variant="danger" isDisabled={typed !== name} onClick={() => (close(), setDone('Projeto excluído (só no exemplo).'))}>
              Excluir
            </Button>
            <Button variant="link" onClick={close}>
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Não pinte de vermelho o botão ou item de menu que só abre a confirmação.',
            'Depois de excluir, confirme com um alerta na página.',
            'Use sempre o mesmo verbo e o mesmo ícone para a mesma ação.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/actions' }

export default page
