import { Button, Modal, type ModalProps } from '@carbon/react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Overlay } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const kind = String(values.kind)
  return (
    <>
      <Button kind={kind === 'danger' ? 'danger' : 'primary'} onClick={() => setOpen(true)}>Abrir modal</Button>
      <Overlay>
        <Modal
          open={open}
          modalHeading={String(values.modalHeading)}
          modalLabel={String(values.modalLabel)}
          size={values.size as ModalProps['size']}
          danger={kind === 'danger'}
          passiveModal={kind === 'passive'}
          primaryButtonText={kind === 'danger' ? 'Excluir' : 'Salvar'}
          secondaryButtonText="Cancelar"
          closeButtonLabel="Fechar"
          // Com ações, o Carbon não deixa fechar por um clique fora.
          preventCloseOnClickOutside={kind !== 'passive'}
          onRequestClose={() => setOpen(false)}
          onRequestSubmit={() => setOpen(false)}
        >
          <p>{kind === 'danger' ? 'O projeto e os arquivos serão apagados. Não há como desfazer.' : 'As alterações valem para todas as pessoas da equipe.'}</p>
        </Modal>
      </Overlay>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Tipo', 'transactional', [['transactional', 'Com ações'], ['danger', 'Perigo'], ['passive', 'Só informa', 'Sem botões; fecha no X.']], { prop: false }),
    txt('modalHeading', 'Título', 'Salvar alterações?'),
    txt('modalLabel', 'Sobretítulo', 'Projeto Portal'),
    choice('size', 'Tamanho', 'sm', ['xs', 'sm', 'md', 'lg']),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Interrompe para uma decisão ou uma tarefa curta. Fora disso, prefira mostrar na própria página."
      sections={[
        {
          title: 'Ações',
          good: { caption: 'O botão repete o verbo do título.', node: <span><b>Excluir projeto?</b> — Cancelar · Excluir</span> },
          bad: { caption: '"Sim" e "Não" obrigam a reler.', node: <span><b>Tem certeza?</b> — Não · Sim</span> },
        },
      ]}
      tips={['Não abra um modal a partir de outro.', 'Há também ComposedModal, para montar cabeçalho, corpo e rodapé à mão.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Modal'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [open, setOpen] = useState(false)')],
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Abrir modal</Button>'),
        ...jsx('Modal', [{ text: 'open={open}' }, str('modalHeading', v.modalHeading), str('modalLabel', v.modalLabel, ''), str('size', v.size, 'md'), flag('kind', v.kind === 'danger', 'danger'), flag('kind', v.kind === 'passive', 'passiveModal'), v.kind !== 'passive' && { key: 'kind', text: 'primaryButtonText="Salvar" secondaryButtonText="Cancelar" preventCloseOnClickOutside' }, { text: 'onRequestClose={() => setOpen(false)}' }], [line('<p>Conteúdo.</p>')]).map((l) => ({ ...l, text: '  ' + l.text })),
        line('</>'),
      ],
    }),
  props: propTable<ModalProps>()([
    { name: 'open', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'modalHeading', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'modalLabel', type: 'ReactNode', default: '—', description: 'Sobretítulo.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Largura.' },
    { name: 'danger', type: 'boolean', default: 'false', description: 'Botão principal vermelho.' },
    { name: 'passiveModal', type: 'boolean', default: 'false', description: 'Sem rodapé.' },
    { name: 'preventCloseOnClickOutside', type: 'boolean', default: '—', description: 'Deve ficar ligado quando há ações.' },
    { name: 'onRequestClose', type: 'função', default: '—', description: 'X, Esc ou clique fora.' },
    { name: 'onRequestSubmit', type: 'função', default: '—', description: 'Botão principal.' },
  ]),
}
export default doc
