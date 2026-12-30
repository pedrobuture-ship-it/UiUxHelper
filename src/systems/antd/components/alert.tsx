import { Alert, Button, type AlertProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [closed, setClosed] = useState(false)
  if (closed) return <Button onClick={() => setClosed(false)}>Mostrar de novo</Button>
  return (
    <Alert
      className={v.banner ? 'an-full' : 'an-wide'}
      type={v.type as AlertProps['type']}
      variant={v.variant as AlertProps['variant']}
      title={String(v.title)}
      description={v.description ? 'Confira os dados e envie de novo até sexta-feira.' : undefined}
      showIcon={v.showIcon as boolean}
      banner={v.banner as boolean}
      closable={v.closable ? { 'aria-label': 'Fechar aviso', onClose: () => setClosed(true) } : false}
      action={v.action ? <Button size="small">Ver</Button> : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'warning', [['success', 'Sucesso'], ['info', 'Info'], ['warning', 'Alerta'], ['error', 'Erro']]),
    txt('title', 'Título', 'O cadastro está incompleto'),
    choice('variant', 'Variante', 'outlined', [['outlined', 'Contorno'], ['filled', 'Preenchido']]),
    bool('description', 'Descrição'),
    bool('showIcon', 'Ícone', true),
    bool('closable', 'Pode fechar'),
    bool('action', 'Ação', false, { prop: 'action' }),
    bool('banner', 'Faixa', false, { hint: 'Vai de ponta a ponta, no topo da página.' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.closable}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Mensagem que <b>fica na página</b> até deixar de valer, sem interromper.</>}
      sections={[
        {
          title: 'O que dizer',
          good: { caption: 'O que houve e o que fazer.', node: <Alert type="error" showIcon title="Pagamento recusado" description="Confira o número do cartão ou use outro." /> },
          bad: { caption: 'Um código sem explicação.', node: <Alert type="error" showIcon title="Erro 0x80070057" /> },
        },
      ]}
      tips={['Resposta passageira a uma ação pede message ou notification.', 'Muitos avisos empilhados deixam de ser lidos.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.action ? ['Alert', 'Button'] : ['Alert'],
      body: jsx('Alert', [
        line(`type="${v.type}"`, 'type'),
        str('title', v.title, ''),
        str('variant', v.variant, 'outlined'),
        !!v.description && { key: 'description', text: 'description="Confira os dados e envie de novo até sexta-feira."' },
        flag('showIcon', v.showIcon),
        !!v.closable && { key: 'closable', text: "closable={{ 'aria-label': 'Fechar aviso' }}" },
        !!v.action && { key: 'action', text: 'action={<Button size="small">Ver</Button>}' },
        flag('banner', v.banner),
      ]),
    }),
  props: propTable<AlertProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'A mensagem. Antes se chamava message.' },
    { name: 'type', type: "'success' | 'info' | 'warning' | 'error'", default: "'info'", description: 'Gravidade.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Detalhe.' },
    { name: 'variant', type: "'outlined' | 'filled'", default: "'outlined'", description: 'Aparência.' },
    { name: 'showIcon', type: 'boolean', default: 'false (true em faixa)', description: 'Ícone do tipo.' },
    { name: 'closable', type: 'boolean | { onClose, closeIcon, aria-label }', default: 'false', description: 'Botão de fechar.' },
    { name: 'action', type: 'ReactNode', default: '—', description: 'Ação no canto.' },
    { name: 'banner', type: 'boolean', default: 'false', description: 'Faixa de topo.' },
  ]),
}

export default doc
