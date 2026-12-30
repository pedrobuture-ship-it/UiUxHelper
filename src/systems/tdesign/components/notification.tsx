import { Button, Notification, NotificationPlugin, type TdNotificationProps } from 'tdesign-react'
import { jsx, line, propTable } from '../../code'
import { bool, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { usePortal } from '../context'
import { example, lines } from '../kit'

const THEMES = ['info', 'success', 'warning', 'error'] as const
type Theme = (typeof THEMES)[number]

const footer = (
  <div style={{ textAlign: 'right' }}>
    <Button variant="text" size="small">
      Ver relatório
    </Button>
  </div>
)

function Demo({ values: v }: { values: Values }) {
  const attach = usePortal()
  const theme = v.theme as Theme
  const shared = {
    title: String(v.title),
    content: v.content ? 'O relatório de março está disponível.' : undefined,
    closeBtn: v.closeBtn as boolean,
    footer: v.footer ? footer : undefined,
  }
  const show = () => {
    // Este plugin só aceita elemento ou seletor, não função; o tipo AttachNode não prevê o elemento.
    NotificationPlugin[theme]({ ...shared, attach: attach() as unknown as string, placement: v.placement as 'top-right', duration: Number(v.duration) * 1000 })
  }
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      {/* Parado, para ver o desenho sem abrir. */}
      <Notification {...shared} theme={theme} duration={0} />
      <Button onClick={show}>Mostrar na tela</Button>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('theme', 'Tipo', 'info', [['info', 'Informação'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']], { prop: 'theme' }),
    txt('title', 'Título', 'Relatório pronto', { prop: 'title' }),
    select('placement', 'Posição', 'top-right', [['top-right', 'Topo, à direita'], ['top-left', 'Topo, à esquerda'], ['bottom-right', 'Base, à direita'], ['bottom-left', 'Base, à esquerda']], { prop: 'placement' }),
    range('duration', 'Segundos na tela', 5, [1, 10, 1], { prop: 'duration' }),
    bool('content', 'Explicação', true, { prop: 'content' }),
    bool('footer', 'Ação no rodapé', false, { prop: 'footer' }),
    bool('closeBtn', 'Botão de fechar', true, { prop: 'closeBtn' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Notification traz <b>um aviso do sistema, com explicação</b>, sem interromper o que a pessoa faz.</>}
      sections={[
        {
          title: 'Aviso com contexto',
          good: { caption: 'Título e uma frase que explica.', node: <Notification theme="success" title="Cópia concluída" content="1 248 arquivos guardados." duration={0} style={{ width: '100%' }} /> },
          bad: { caption: 'Para um simples "copiado", basta o Message.', node: <Notification theme="success" title="Copiado" duration={0} style={{ width: '100%' }} /> },
        },
      ]}
      tips={['Aparece no alto à direita ou num dos cantos de baixo, fora do caminho do conteúdo.', 'Muitos avisos de uma vez não podem se sobrepor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'NotificationPlugin'],
      setup: lines(
        `const show = () => NotificationPlugin.${v.theme}({`,
        [`  title: ${JSON.stringify(v.title)},`, 'title'],
        ...(v.content ? [["  content: 'O relatório de março está disponível.',", 'content'] as [string, string]] : []),
        ...(v.placement !== 'top-right' ? [[`  placement: '${v.placement}',`, 'placement'] as [string, string]] : []),
        [`  duration: ${Number(v.duration) * 1000},`, 'duration'],
        ...(v.footer ? [['  footer: <Button variant="text" size="small">Ver relatório</Button>,', 'footer'] as [string, string]] : []),
        [`  closeBtn: ${Boolean(v.closeBtn)},`, 'closeBtn'],
        '})',
      ),
      body: [...jsx('Button', [line('onClick={show}', 'theme')], [line('Mostrar na tela')])],
    }),
  props: propTable<TdNotificationProps & { placement?: string; attach?: unknown }>()([
    { name: 'title', type: 'TNode', default: '—', description: 'Título.' },
    { name: 'content', type: 'TNode', default: '—', description: 'Explicação.' },
    { name: 'theme', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Tipo; no plugin, é o nome da função.' },
    { name: 'duration', type: 'number', default: '3000', description: 'Tempo na tela em ms; 0 não fecha.' },
    { name: 'placement', type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'", default: "'top-right'", description: 'NotificationPlugin: canto.' },
    { name: 'footer', type: 'TNode', default: '—', description: 'Ações.' },
    { name: 'closeBtn', type: 'TNode', default: '—', description: 'Botão de fechar.' },
    { name: 'icon', type: 'TNode', default: 'true', description: 'Ícone do tipo.' },
    { name: 'attach', type: 'string | HTMLElement', default: "'body'", description: 'NotificationPlugin: onde montar; função é ignorada.' },
    { name: 'onCloseBtnClick', type: '(context) => void', default: '—', description: 'Clicou em fechar.' },
  ]),
}

export default doc
