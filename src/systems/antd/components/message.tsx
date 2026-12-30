import { App, Button } from 'antd'
import type { ArgsProps } from 'antd/es/message'
import { jsx, line, propTable } from '../../code'
import { choice, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const { message } = App.useApp()
  const show = () =>
    message.open({ type: v.type as ArgsProps['type'], content: String(v.content), duration: Number(v.duration) })
  return (
    <span className="row">
      <Button type="primary" onClick={show}>
        Mostrar mensagem
      </Button>
      <Button onClick={() => message.destroy()}>Fechar todas</Button>
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('type', 'Tipo', 'success', [['success', 'Sucesso'], ['info', 'Informação'], ['warning', 'Alerta'], ['error', 'Erro'], ['loading', 'Carregando']]),
    txt('content', 'Texto', 'Pedido salvo'),
    range('duration', 'Segundos', 3, [0, 10, 1], { hint: 'Zero não fecha sozinho.' }),
    choice('how', 'Chamada', 'hook', [['hook', 'App.useApp', 'Dentro de um App: herda tema e idioma.'], ['own', 'useMessage', 'Sem App: você coloca o contextHolder.']], { prop: 'API' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Aviso curto no alto e no centro, que <b>some sozinho</b>, para responder a uma ação.</>}
      sections={[
        {
          title: 'Curto e descartável',
          good: { caption: 'Confirma o que a pessoa acabou de fazer.', node: <p>"Pedido salvo"</p> },
          bad: { caption: 'Texto longo ou que precisa de ação some antes de ser usado; use notification, Alert ou Modal.', node: <p>Três parágrafos sobre o contrato</p> },
        },
      ]}
      tips={['O chamado estático message.success() não enxerga o ConfigProvider.', 'Com key, a mesma mensagem passa de "carregando" para "pronto".']}
    />
  ),
  code: (v) => {
    const call = [
      line('const show = () =>'),
      line(`  message.open({ type: '${v.type}', content: ${JSON.stringify(String(v.content))}, duration: ${v.duration} })`, v.how === 'hook' ? 'type' : 'how'),
      line(''),
    ]
    if (v.how === 'own') {
      return example({
        imports: ['Button', 'message'],
        setup: [line('const [api, contextHolder] = message.useMessage()', 'how'), ...call.map((l) => ({ ...l, text: l.text.replace('message.open', 'api.open') }))],
        body: lines('<>', '  {contextHolder}', '  <Button onClick={show}>Salvar</Button>', '</>'),
      })
    }
    return example({
      imports: ['App', 'Button'],
      setup: [line('// dentro de um <App>'), line('const { message } = App.useApp()', 'how'), ...call],
      body: jsx('Button', [line('onClick={show}')], lines('Salvar')),
    })
  },
  props: propTable<ArgsProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'O texto.' },
    { name: 'type', type: "'success' | 'info' | 'warning' | 'error' | 'loading'", default: '—', description: 'Ícone e cor.' },
    { name: 'duration', type: 'number', default: '3', description: 'Segundos; 0 não fecha.' },
    { name: 'key', type: 'string | number', default: '—', description: 'Para atualizar ou fechar uma.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone próprio.' },
    { name: 'pauseOnHover', type: 'boolean', default: 'true', description: 'Para o tempo sob o mouse.' },
    { name: 'onClose', type: '() => void', default: '—', description: 'Fechou.' },
  ]),
}

export default doc
