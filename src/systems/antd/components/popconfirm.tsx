import { DeleteOutlined } from '@ant-design/icons'
import { App, Button, Popconfirm, type PopconfirmProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'
import { placementControl } from '../placements'

function Demo({ values: v }: { values: Values }) {
  const { message } = App.useApp()
  return (
    <Popconfirm
      title={String(v.title)}
      description={v.description ? 'O cliente não será avisado.' : undefined}
      placement={v.placement as PopconfirmProps['placement']}
      okText="Excluir"
      cancelText="Voltar"
      okButtonProps={{ danger: v.danger as boolean }}
      showCancel={v.showCancel as boolean}
      disabled={v.disabled as boolean}
      // Demora de propósito: onConfirm que devolve promessa mostra o botão girando.
      onConfirm={() => new Promise<void>((done) => setTimeout(() => { message.success('Excluído'); done() }, 800))}
    >
      <Button danger icon={<DeleteOutlined />}>
        Excluir item
      </Button>
    </Popconfirm>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Pergunta', 'Excluir este item?'),
    bool('description', 'Explicação', true),
    placementControl(),
    bool('danger', 'Ação perigosa', true, { prop: 'okButtonProps' }),
    bool('showCancel', 'Botão de voltar', true),
    bool('disabled', 'Sem confirmação', false, { hint: 'O clique passa direto para o botão.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Confirmação <b>compacta</b>, presa ao botão que a chamou.</>}
      sections={[
        {
          title: 'O tamanho da confirmação',
          good: { caption: 'Uma ação pontual numa linha da tabela.', node: <p>"Excluir este item?"</p> },
          bad: { caption: 'Consequências longas ou graves pedem Modal.', node: <p>Encerrar a conta inteira</p> },
        },
      ]}
      tips={['Se dá para desfazer, desfazer incomoda menos que perguntar.', 'Devolva uma promessa em onConfirm para mostrar o andamento.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Popconfirm'],
      extraImports: [icons('DeleteOutlined')],
      body: jsx(
        'Popconfirm',
        [
          String(v.title) ? str('title', v.title, '') : line('title=""', 'title'),
          !!v.description && { key: 'description', text: 'description="O cliente não será avisado."' },
          str('placement', v.placement, 'top'),
          line('okText="Excluir"'),
          line('cancelText="Voltar"'),
          !!v.danger && { key: 'danger', text: 'okButtonProps={{ danger: true }}' },
          !v.showCancel && { key: 'showCancel', text: 'showCancel={false}' },
          flag('disabled', v.disabled),
          line('onConfirm={() => {}}'),
        ],
        lines('<Button danger icon={<DeleteOutlined />}>Excluir item</Button>'),
      ),
    }),
  props: propTable<PopconfirmProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'A pergunta.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Consequência.' },
    { name: 'onConfirm', type: '(e) => void | Promise', default: '—', description: 'Confirmou.' },
    { name: 'onCancel', type: '(e) => void', default: '—', description: 'Desistiu.' },
    { name: 'okText', type: 'string', default: "'OK'", description: 'Texto do confirmar.' },
    { name: 'cancelText', type: 'string', default: "'Cancel'", description: 'Texto do cancelar (o idioma traduz).' },
    { name: 'okButtonProps', type: 'ButtonProps', default: '—', description: 'Ex.: danger.' },
    { name: 'showCancel', type: 'boolean', default: 'true', description: 'Botão de cancelar.' },
    { name: 'placement', type: '12 posições', default: "'top'", description: 'Posição.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Não pergunta.' },
  ]),
}

export default doc
