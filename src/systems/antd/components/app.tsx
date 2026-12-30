import { App, Button, type AppProps } from 'antd'
import { jsx, line, propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const calls = {
  message: ["message.success('Pedido salvo')", 'Salvar pedido'],
  notification: ["notification.info({ title: 'Relatório pronto' })", 'Gerar relatório'],
  modal: ["modal.warning({ title: 'Sua sessão vai expirar' })", 'Avisar sobre a sessão'],
}

function Demo({ values: v }: { values: Values }) {
  const { message, notification, modal } = App.useApp()
  const call = {
    message: () => message.success('Pedido salvo'),
    notification: () => notification.info({ title: 'Relatório pronto' }),
    modal: () => modal.warning({ title: 'Sua sessão vai expirar' }),
  }[v.api as keyof typeof calls]
  return (
    <Button type="primary" onClick={call}>
      {calls[v.api as keyof typeof calls][1]}
    </Button>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('api', 'O que chamar', 'message', [['message', 'message'], ['notification', 'notification'], ['modal', 'modal']], { prop: 'App.useApp()' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Envolve a aplicação para dar estilos de base e entregar <b>message, notification e modal</b> pelo App.useApp(), já com tema e idioma.</>}
      sections={[
        {
          title: 'Onde colocar',
          good: { caption: 'Um App na raiz, logo dentro do ConfigProvider.', node: <p>ConfigProvider › App › páginas</p> },
          bad: { caption: 'Chamar message.success() estático perde o tema.', node: <p>Aviso com cores e idioma padrão</p> },
        },
      ]}
      tips={['useApp só funciona em componentes abaixo do App.', 'Com component={false} não há elemento raiz nem estilos de base.']}
    />
  ),
  code: (v) => {
    const api = v.api as keyof typeof calls
    return example({
      imports: ['App', 'Button', 'ConfigProvider'],
      setup: [
        line('function Action() {'),
        line(`  const { ${api} } = App.useApp()`, 'api'),
        line(`  return <Button onClick={() => ${calls[api][0]}}>${calls[api][1]}</Button>`, 'api'),
        ...lines('}', ''),
      ],
      body: jsx('ConfigProvider', [], jsx('App', [], [line('<Action />')])),
    })
  },
  props: propTable<AppProps>()([
    { name: 'component', type: 'ComponentType | false', default: "'div'", description: 'Elemento raiz.' },
    { name: 'message', type: 'MessageConfig', default: '—', description: 'Padrões das mensagens.' },
    { name: 'notification', type: 'NotificationConfig', default: '—', description: 'Padrões das notificações.' },
  ]),
}

export default doc
