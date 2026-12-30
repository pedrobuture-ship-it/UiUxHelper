import { ActionableNotification, Button, InlineNotification, ToastNotification, type InlineNotificationProps } from '@carbon/react'
import { useEffect, useState } from 'react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Overlay } from '../context'
import { example } from '../kit'

const kinds = { info: 'Informação neutra.', success: 'Deu certo.', warning: 'Atenção antes que vire problema.', error: 'Falhou.' }
const titles: Record<string, string> = { info: 'Atualização disponível', success: 'Pedido enviado', warning: 'Espaço quase cheio', error: 'Falha ao salvar' }

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  const [toast, setToast] = useState(0)
  const kind = values.kind as InlineNotificationProps['kind']
  const common = { kind, title: titles[String(values.kind)], subtitle: String(values.subtitle), lowContrast: values.lowContrast as boolean, 'aria-label': 'Fechar' }
  useEffect(() => setOpen(true), [values.kind, values.variant])
  if (values.variant === 'toast')
    return (
      <>
        <Button onClick={() => setToast((n) => n + 1)}>Mostrar toast</Button>
        {toast > 0 && (
          <Overlay>
            <div style={{ position: 'absolute', top: 8, right: 8 }}>
              <ToastNotification key={toast} {...common} caption="agora" timeout={Number(values.timeout)} />
            </div>
          </Overlay>
        )}
      </>
    )
  if (!open) return <Button kind="ghost" onClick={() => setOpen(true)}>Mostrar de novo</Button>
  const close = () => {
    setOpen(false)
    return false
  }
  return values.variant === 'actionable' ? (
    <ActionableNotification {...common} actionButtonLabel="Ver detalhes" inline onClose={close} hasFocus={false} hideCloseButton={values.hideCloseButton as boolean} />
  ) : (
    <InlineNotification {...common} onClose={close} hideCloseButton={values.hideCloseButton as boolean} />
  )
}

const names: Record<string, string> = { inline: 'InlineNotification', toast: 'ToastNotification', actionable: 'ActionableNotification' }

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'inline', [['inline', 'Na página', 'Junto do que ela se refere.'], ['toast', 'Toast', 'Flutua num canto e some.'], ['actionable', 'Com ação']], { prop: false }),
    choice('kind', 'Tipo', 'info', Object.entries(kinds).map(([value, hint]) => [value, value, hint])),
    txt('subtitle', 'Detalhe', 'Veja o que mudou.'),
    bool('lowContrast', 'Fundo claro', true),
    bool('hideCloseButton', 'Sem botão de fechar'),
    range('timeout', 'Some depois de (ms)', 6000, [0, 10000, 1000], { hint: 'Só no toast; 0 não some.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Avisos do sistema, em três formas. A escolha depende de quanto o aviso deve interromper." tips={['Erro que impede seguir não pode sumir sozinho.', 'Não ponha links ou botões num toast que some: use ActionableNotification.', 'Título curto e o que fazer no detalhe.']} />,
  code: (v) => {
    const name = names[String(v.variant)]
    return example({ imports: [name], body: jsx(name, [str('kind', v.kind, 'error'), { key: 'kind', text: `title="${titles[String(v.kind)]}"` }, str('subtitle', v.subtitle, ''), flag('lowContrast', v.lowContrast), flag('hideCloseButton', v.hideCloseButton), v.variant === 'toast' && num('timeout', v.timeout, 0), v.variant === 'actionable' && { key: 'variant', text: 'actionButtonLabel="Ver detalhes" inline' }]) })
  },
  props: propTable<InlineNotificationProps>()([
    { name: 'kind', type: "'error' | 'info' | 'success' | 'warning' | …", default: "'error'", description: 'Cor e ícone.' },
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'subtitle', type: 'ReactNode', default: '—', description: 'Detalhe.' },
    { name: 'lowContrast', type: 'boolean', default: 'false', description: 'Fundo suave em vez de invertido.' },
    { name: 'hideCloseButton', type: 'boolean', default: 'false', description: 'Fica na tela.' },
    { name: 'onClose', type: 'função', default: '—', description: 'Ao fechar.' },
    { name: 'role', type: "'alert' | 'log' | 'status'", default: "'status'", description: 'Como o leitor de tela anuncia.' },
  ]),
}
export default doc
