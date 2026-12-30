import { useState } from 'react'
import { BrButton, BrModal, type BrModalProps } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Overlay } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <BrButton primary onClick={() => setOpen(true)}>
        Abrir modal
      </BrButton>
      {open && (
        <Overlay>
          <BrModal
            isOpen
            title={String(values.title)}
            position={values.position as BrModalProps['position']}
            showClose={values.showClose as boolean}
            primaryAction={{ label: String(values.action), action: close }}
            secondaryAction={values.cancel ? { label: 'Cancelar', action: close } : undefined}
            onClose={close}
          >
            {String(values.text)}
          </BrModal>
        </Overlay>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Cancelar o agendamento?'),
    txt('text', 'Texto', 'O horário volta a ficar disponível para outra pessoa.', { prop: 'children' }),
    txt('action', 'Ação principal', 'Cancelar agendamento', { prop: 'primaryAction' }),
    choice('position', 'Posição', 'center', [
      ['top', 'Topo'],
      ['center', 'Centro'],
      ['bottom', 'Base'],
    ]),
    bool('cancel', 'Ação secundária', true, { prop: 'secondaryAction' }),
    bool('showClose', 'Botão de fechar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Modal <b>interrompe</b> para pedir uma decisão. O resto da tela fica bloqueado até ela ser tomada.
        </>
      }
      sections={[
        {
          title: 'Ações',
          good: { caption: 'O botão diz o que será feito.', node: <div className="row"><BrButton secondary size="small">Voltar</BrButton><BrButton primary size="small">Excluir documento</BrButton></div> },
          bad: { caption: '"Sim" e "Não" obrigam a reler a pergunta.', node: <div className="row"><BrButton secondary size="small">Não</BrButton><BrButton primary size="small">Sim</BrButton></div> },
        },
      ]}
      tips={['Use pouco: para aviso sem decisão, uma mensagem basta.', 'Nunca abra um modal sobre outro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrButton', 'BrModal'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [open, setOpen] = useState(false)'), line('const close = () => setOpen(false)'), line('')],
      body: [
        line('<>'),
        line('  <BrButton primary onClick={() => setOpen(true)}>Abrir modal</BrButton>'),
        ...jsx(
          'BrModal',
          [
            { text: 'isOpen={open}' },
            str('title', v.title),
            str('position', v.position, 'center'),
            flag('showClose', v.showClose),
            { text: `primaryAction={{ label: ${JSON.stringify(v.action)}, action: close }}`, key: 'action' },
            !!v.cancel && { key: 'cancel', text: "secondaryAction={{ label: 'Cancelar', action: close }}" },
            { text: 'onClose={close}' },
          ],
          [line(String(v.text).replace(/[<>{}&]/g, ''), 'text')],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<BrModalProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto ou fechado.' },
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'primaryAction', type: '{ label, action, disabled }', default: '—', description: 'Botão principal.' },
    { name: 'secondaryAction', type: '{ label, action, disabled }', default: '—', description: 'Botão de apoio.' },
    { name: 'onClose', type: '() => void', default: '—', description: 'Chamado ao fechar.' },
    { name: 'showClose', type: 'boolean', default: 'false', description: 'X no canto.' },
    { name: 'position', type: "'top' | 'center' | 'bottom'", default: "'center'", description: 'Onde aparece.' },
  ]),
}

export default doc
