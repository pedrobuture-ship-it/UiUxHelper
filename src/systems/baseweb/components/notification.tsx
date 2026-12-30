import { Notification } from 'baseui/notification'
import type { ToastProps } from 'baseui/toast'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const kinds = { info: 'Novidade ou contexto.', positive: 'Deu certo.', warning: 'Pode dar problema.', negative: 'Algo falhou.' }

const doc: ComponentDoc = {
  controls: [variant('kind', 'Tipo', 'info', kinds), txt('message', 'Texto', 'Há obras na sua rota de hoje.', { prop: 'children' }), bool('closeable', 'Botão de fechar')],
  Preview: ({ values }) => (
    <Notification key={String(values.closeable)} kind={values.kind as ToastProps['kind']} closeable={values.closeable as boolean}>
      {String(values.message)}
    </Notification>
  ),
  Sample: ({ option }) => (
    <Notification kind={option as ToastProps['kind']} overrides={{ Body: { style: { width: 'auto', margin: 0 } } }}>
      Aviso
    </Notification>
  ),
  Usage: () => <Usage intro="Aviso que fica na página, perto do assunto, até a situação mudar." tips={['Não some sozinha.', 'Se precisar de título e ação, use Banner.', 'Se confirma algo que a pessoa acabou de fazer, use Toast.']} />,
  code: (v) => example({ from: 'notification', imports: ['Notification'], body: jsx('Notification', [str('kind', v.kind, 'info'), flag('closeable', v.closeable)], [v.message ? text('message', v.message) : { key: 'message', text: "{''}" }]) }),
  props: propTable<ToastProps>()([
    { name: 'children', type: 'nó', default: 'obrigatório', description: 'Mensagem.' },
    { name: 'kind', type: 'KIND', default: "'info'", description: 'Significado.' },
    { name: 'closeable', type: 'boolean', default: 'false', description: 'Botão de fechar.' },
    { name: 'onClose', type: '() => void', default: '—', description: 'Ao fechar.' },
  ]),
}
export default doc
