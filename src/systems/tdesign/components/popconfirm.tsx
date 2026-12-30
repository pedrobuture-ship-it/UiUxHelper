import { Button, Popconfirm, type PopconfirmProps } from 'tdesign-react'
import { useState } from 'react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

/** O balão desenhado parado, para comparar os textos sem precisar abrir. */
const balloon = (question: string, confirm: string, cancel: string) => (
  <div style={{ padding: 12, borderRadius: 6, boxShadow: 'var(--td-shadow-2)' }}>
    <p style={{ margin: '0 0 8px' }}>{question}</p>
    <span className="row">
      <Button size="small" theme="danger">
        {confirm}
      </Button>
      <Button size="small" variant="outline" theme="default">
        {cancel}
      </Button>
    </span>
  </div>
)

function Demo({ values: v }: { values: Values }) {
  const [status, setStatus] = useState('')
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
      <Popconfirm
        content={String(v.content)}
        theme={v.theme as PopconfirmProps['theme']}
        placement={v.placement as PopconfirmProps['placement']}
        showArrow={v.arrow as boolean}
        confirmBtn="Arquivar"
        cancelBtn={v.cancel ? 'Manter' : null}
        onConfirm={() => setStatus('Arquivado.')}
        onCancel={() => setStatus('Nada mudou.')}
      >
        <Button variant="outline" theme="default">
          Arquivar conversa
        </Button>
      </Popconfirm>
      <span role="status" style={{ minHeight: 20, color: 'var(--td-text-color-secondary)' }}>
        {status}
      </span>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Pergunta', 'Arquivar esta conversa?', { prop: 'content' }),
    select('theme', 'Tipo', 'default', [['default', 'Neutro'], ['warning', 'Alerta'], ['danger', 'Perigo']], { prop: 'theme' }),
    choice('placement', 'Posição', 'top', [['top', 'Acima'], ['right', 'Direita'], ['bottom', 'Abaixo'], ['left', 'Esquerda']], { prop: 'placement' }),
    bool('arrow', 'Seta', true, { prop: 'showArrow' }),
    bool('cancel', 'Botão de desistir', true, { prop: 'cancelBtn' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Popconfirm <b>pede uma segunda confirmação junto do botão</b>, sem abrir um diálogo.</>}
      sections={[
        {
          title: 'Pergunta e botão claros',
          good: { caption: 'Diz a consequência e o botão repete a ação.', node: balloon('Excluir o rascunho? Não dá para desfazer.', 'Excluir', 'Manter') },
          bad: { caption: '"Confirma?" deixa a dúvida no ar.', node: balloon('Confirma?', 'Sim', 'Não') },
        },
      ]}
      tips={['O balão abre onde não cubra a informação em que se baseia a decisão nem saia da tela.', 'Depois de agir, um Message confirma o resultado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Popconfirm'],
      body: jsx(
        'Popconfirm',
        [
          str('content', v.content),
          str('theme', v.theme, 'default'),
          str('placement', v.placement, 'top'),
          raw('arrow', !v.arrow, 'showArrow={false}'),
          line('confirmBtn="Arquivar"'),
          line(v.cancel ? 'cancelBtn="Manter"' : 'cancelBtn={null}', 'cancel'),
          line('onConfirm={() => console.log(\'arquivado\')}'),
        ],
        [line('<Button variant="outline">Arquivar conversa</Button>')],
      ),
    }),
  props: propTable<PopconfirmProps>()([
    { name: 'content', type: 'TNode', default: '—', description: 'A pergunta.' },
    { name: 'theme', type: "'default' | 'warning' | 'danger'", default: "'default'", description: 'Cor do ícone.' },
    { name: 'placement', type: 'PopupPlacement', default: "'top'", description: 'Onde abre.' },
    { name: 'confirmBtn', type: 'string | ButtonProps | TNode', default: "''", description: 'Botão que confirma.' },
    { name: 'cancelBtn', type: 'string | ButtonProps | TNode | null', default: "''", description: 'Botão que desiste; null esconde.' },
    { name: 'showArrow', type: 'boolean', default: 'true', description: 'Seta.' },
    { name: 'icon', type: 'TNode', default: '—', description: 'Ícone próprio.' },
    { name: 'visible', type: 'boolean', default: '—', description: 'Controle externo.' },
    { name: 'onConfirm', type: '(context) => void', default: '—', description: 'Confirmou.' },
    { name: 'onCancel', type: '(context) => void', default: '—', description: 'Desistiu.' },
  ]),
}

export default doc
