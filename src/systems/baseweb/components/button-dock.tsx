import { Button, KIND } from 'baseui/button'
import { ButtonDock, type ButtonDockProps } from 'baseui/button-dock'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('primary', 'Ação principal', 'Confirmar', { prop: 'primaryAction' }),
    bool('secondary', 'Ação secundária', true, { prop: 'secondaryActions' }),
    bool('dismiss', 'Ação de sair', true, { prop: 'dismissiveAction' }),
    bool('accessory', 'Texto acima', false, { prop: 'topAccessory' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 420, maxWidth: '100%' }}>
      <ButtonDock
        primaryAction={<Button>{String(values.primary)}</Button>}
        secondaryActions={values.secondary ? [<Button kind={KIND.secondary}>Editar</Button>] : undefined}
        dismissiveAction={values.dismiss ? <Button kind={KIND.tertiary}>Voltar</Button> : undefined}
        topAccessory={values.accessory ? <div style={{ textAlign: 'center' }}>Total estimado: R$ 24,90</div> : undefined}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="O dock guarda as ações finais de uma tela ou diálogo, sempre no mesmo lugar, e se reorganiza quando falta largura."
      tips={['No máximo duas ações secundárias.', 'A ação de sair fica separada das que avançam.']}
    />
  ),
  code: (v) =>
    example({
      from: 'button-dock',
      imports: ['ButtonDock'],
      extraImports: [from('button', 'Button, KIND')],
      body: [
        line('<ButtonDock'),
        { key: 'primary', text: `  primaryAction={<Button>{${JSON.stringify(v.primary)}}</Button>}` },
        ...[
          !!v.secondary && { key: 'secondary', text: '  secondaryActions={[<Button kind={KIND.secondary}>Editar</Button>]}' },
          !!v.dismiss && { key: 'dismiss', text: '  dismissiveAction={<Button kind={KIND.tertiary}>Voltar</Button>}' },
          !!v.accessory && { key: 'accessory', text: '  topAccessory={<div>Total estimado: R$ 24,90</div>}' },
        ].filter((l) => !!l),
        line('/>'),
      ],
    }),
  props: propTable<ButtonDockProps>()([
    { name: 'primaryAction', type: 'nó', default: '—', description: 'Botão principal.' },
    { name: 'secondaryActions', type: '[nó] ou [nó, nó]', default: '—', description: 'Até duas alternativas.' },
    { name: 'dismissiveAction', type: 'nó', default: '—', description: 'Cancelar ou voltar.' },
    { name: 'topAccessory', type: 'nó', default: '—', description: 'Conteúdo acima dos botões.' },
  ]),
}
export default doc
