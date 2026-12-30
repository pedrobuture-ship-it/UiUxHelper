import { Button, Message, MessagePlugin, type TdMessageProps } from 'tdesign-react'
import { line, propTable } from '../../code'
import { bool, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { usePortal } from '../context'
import { example, lines } from '../kit'

const THEMES = ['info', 'success', 'warning', 'error', 'question', 'loading'] as const
type Theme = (typeof THEMES)[number]

function Demo({ values: v }: { values: Values }) {
  const attach = usePortal()
  const theme = v.theme as Theme
  const show = () => {
    MessagePlugin[theme]({
      attach,
      content: String(v.content),
      placement: v.placement as 'top',
      duration: Number(v.duration) * 1000,
      closeBtn: v.closeBtn as boolean,
    })
  }
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      {/* Parado, para ver o desenho sem abrir. */}
      <Message theme={theme} duration={0} closeBtn={v.closeBtn as boolean}>
        {String(v.content)}
      </Message>
      <Button onClick={show}>Mostrar na tela</Button>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('theme', 'Tipo', 'success', [['info', 'Informação'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro'], ['question', 'Pergunta'], ['loading', 'Em andamento']], { prop: 'theme' }),
    txt('content', 'Texto', 'Alterações salvas', { prop: 'content' }),
    select('placement', 'Posição', 'top', [['top', 'Topo, no centro'], ['top-right', 'Topo, à direita'], ['bottom-left', 'Base, à esquerda'], ['center', 'No meio'], ['bottom', 'Base, no centro']], { prop: 'placement' }),
    range('duration', 'Segundos na tela', 3, [1, 10, 1], { prop: 'duration' }),
    bool('closeBtn', 'Botão de fechar', false, { prop: 'closeBtn' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Message dá <b>um retorno curto e passageiro</b> sobre o que a pessoa acabou de fazer.</>}
      sections={[
        {
          title: 'Curto',
          good: { caption: 'Lido de relance.', node: <Message theme="success" duration={0}>Enviado</Message> },
          bad: { caption: 'Some antes de acabar de ler.', node: <Message theme="info" duration={0}>Sua solicitação foi registrada e será analisada pela equipe em até cinco dias úteis, conforme o regulamento.</Message> },
        },
      ]}
      tips={['Aparece em geral no topo ao centro, no alto à direita ou embaixo à esquerda.', 'Aviso do sistema com título e explicação é com o Notification.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'MessagePlugin'],
      setup: lines(
        `const show = () => MessagePlugin.${v.theme}({`,
        [`  content: ${JSON.stringify(v.content)},`, 'content'],
        ...(v.placement !== 'top' ? [[`  placement: '${v.placement}',`, 'placement'] as [string, string]] : []),
        ...(Number(v.duration) !== 3 ? [[`  duration: ${Number(v.duration) * 1000},`, 'duration'] as [string, string]] : []),
        ...(v.closeBtn ? [['  closeBtn: true,', 'closeBtn'] as [string, string]] : []),
        '})',
      ),
      body: [line('<Button onClick={show}>Mostrar na tela</Button>', 'theme')],
    }),
  props: propTable<TdMessageProps & { placement?: string; attach?: unknown }>()([
    { name: 'content', type: 'TNode', default: '—', description: 'O texto.' },
    { name: 'theme', type: "'info' | 'success' | 'warning' | 'error' | 'question' | 'loading'", default: "'info'", description: 'Tipo; no plugin, é o nome da função.' },
    { name: 'duration', type: 'number', default: '3000', description: 'Tempo na tela em ms; 0 não fecha.' },
    { name: 'placement', type: "'top' | 'center' | 'bottom' | 'top-right' | …", default: "'top'", description: 'MessagePlugin: posição.' },
    { name: 'closeBtn', type: 'TNode', default: '—', description: 'Botão de fechar.' },
    { name: 'icon', type: 'TNode', default: 'true', description: 'Ícone do tipo.' },
    { name: 'attach', type: 'AttachNode', default: "'body'", description: 'MessagePlugin: onde montar.' },
    { name: 'onClose', type: '(context) => void', default: '—', description: 'Fechou.' },
  ]),
}

export default doc
