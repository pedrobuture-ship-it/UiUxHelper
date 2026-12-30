import { App, Button } from 'antd'
import type { ArgsProps } from 'antd/es/notification'
import { line, propTable } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const { notification } = App.useApp()
  const show = () => {
    const key = `aviso-${Date.now()}`
    notification[v.type as 'success']({
      key,
      title: String(v.title),
      description: v.description ? 'O arquivo tem 240 linhas e já pode ser baixado.' : undefined,
      placement: v.placement as ArgsProps['placement'],
      duration: Number(v.duration),
      showProgress: v.showProgress as boolean,
      actions: v.actions ? <Button size="small" type="primary" onClick={() => notification.destroy(key)}>Baixar</Button> : undefined,
    })
  }
  return (
    <span className="row">
      <Button type="primary" onClick={show}>
        Mostrar notificação
      </Button>
      <Button onClick={() => notification.destroy()}>Fechar todas</Button>
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'success', [['success', 'Sucesso'], ['info', 'Info'], ['warning', 'Alerta'], ['error', 'Erro']]),
    txt('title', 'Título', 'Relatório pronto'),
    bool('description', 'Descrição', true),
    select('placement', 'Canto', 'topRight', [['topRight', 'Alto, à direita'], ['topLeft', 'Alto, à esquerda'], ['top', 'Alto, no centro'], ['bottomRight', 'Embaixo, à direita'], ['bottomLeft', 'Embaixo, à esquerda'], ['bottom', 'Embaixo, no centro']]),
    range('duration', 'Segundos', 5, [0, 15, 1], { hint: 'Zero não fecha sozinho.' }),
    bool('showProgress', 'Barra de tempo'),
    bool('actions', 'Botão de ação'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Aviso num canto da tela, com título, texto e até uma ação. Serve também para o que o <b>sistema</b> avisa por conta própria.</>}
      sections={[
        {
          title: 'message ou notification',
          good: { caption: 'Algo que terminou em segundo plano, com o que fazer.', node: <p>"Relatório pronto" · Baixar</p> },
          bad: { caption: 'Um "salvo" não precisa de cartão no canto.', node: <p>Notificação a cada tecla</p> },
        },
      ]}
      tips={['Se há ação, dê tempo ou não feche sozinho.', 'Vários avisos se empilham a partir do terceiro.', "role: 'status' evita interromper o leitor de tela quando não é urgente."]}
    />
  ),
  code: (v) =>
    example({
      imports: ['App', 'Button'],
      setup: [
        line('// dentro de um <App>'),
        line('const { notification } = App.useApp()'),
        line('const show = () =>'),
        line(`  notification.${v.type}({`, 'type'),
        line(`    title: ${JSON.stringify(String(v.title))},`, 'title'),
        ...(v.description ? [line("    description: 'O arquivo tem 240 linhas e já pode ser baixado.',", 'description')] : []),
        line(`    placement: '${v.placement}',`, 'placement'),
        line(`    duration: ${v.duration},`, 'duration'),
        ...(v.showProgress ? [line('    showProgress: true,', 'showProgress')] : []),
        ...(v.actions ? [line('    actions: <Button size="small">Baixar</Button>,', 'actions')] : []),
        ...lines('  })', ''),
      ],
      body: lines('<Button onClick={show}>Gerar</Button>'),
    }),
  props: propTable<ArgsProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título. Antes se chamava message.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto.' },
    { name: 'placement', type: '6 posições', default: "'topRight'", description: 'Onde aparece.' },
    { name: 'duration', type: 'number | false', default: '4.5', description: 'Segundos; 0 não fecha.' },
    { name: 'showProgress', type: 'boolean', default: '—', description: 'Barra do tempo.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Botões.' },
    { name: 'role', type: "'alert' | 'status'", default: "'alert'", description: 'Urgência para leitor de tela.' },
    { name: 'key', type: 'string', default: '—', description: 'Para atualizar ou fechar.' },
    { name: 'onClose', type: '() => void', default: '—', description: 'Fechou.' },
  ]),
}

export default doc
