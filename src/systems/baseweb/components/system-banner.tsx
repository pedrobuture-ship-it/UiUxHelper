import { Alert, ArrowRight } from 'baseui/icon'
import { SystemBanner } from 'baseui/system-banner'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof SystemBanner>

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Sem conexão'),
    choice('kind', 'Tipo', 'info', [['info', 'Informação'], ['positive', 'Certo'], ['warning', 'Atenção'], ['negative', 'Erro']]),
    bool('icon', 'Ícone', true, { prop: 'artworkIcon' }),
    bool('primary', 'Ação principal', true, { prop: 'primaryAction', hint: 'A faixa inteira vira o botão.' }),
    bool('secondary', 'Segunda ação', false, { prop: 'secondaryAction' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%' }}>
      <SystemBanner
        title={String(values.title)}
        kind={values.kind as Props['kind']}
        artworkIcon={values.icon ? ({ size }) => <Alert size={size} /> : undefined}
        primaryAction={values.primary ? { label: 'Tentar de novo', icon: ({ size }) => <ArrowRight size={size} />, onClick: () => {} } : undefined}
        secondaryAction={values.secondary ? { label: 'Ajuda', onClick: () => {} } : undefined}
      >
        Seus pedidos serão enviados quando a rede voltar.
      </SystemBanner>
    </div>
  ),
  Usage: () => <Usage intro="Faixa no topo de tudo, para algo que afeta o aplicativo inteiro, como falta de rede." tips={['Mostre só enquanto a situação durar.', 'Diga o que ainda funciona.', 'O texto da ação principal só é lido por leitores de tela: na tela, o clique vale na faixa toda.', 'Para um aviso sobre uma parte da tela, use Banner.']} />,
  code: (v) =>
    example({
      from: 'system-banner',
      imports: ['SystemBanner'],
      extraImports: [!!v.icon && { key: 'icon', text: "import { Alert } from 'baseui/icon'" }, !!v.primary && { key: 'primary', text: "import { ArrowRight } from 'baseui/icon'" }],
      body: jsx(
        'SystemBanner',
        [
          str('title', v.title, ''),
          str('kind', v.kind, 'info'),
          !!v.icon && { key: 'icon', text: 'artworkIcon={({ size }) => <Alert size={size} />}' },
          !!v.primary && { key: 'primary', text: "primaryAction={{ label: 'Tentar de novo', icon: ({ size }) => <ArrowRight size={size} />, onClick: () => {} }}" },
          !!v.secondary && { key: 'secondary', text: "secondaryAction={{ label: 'Ajuda', onClick: () => {} }}" },
        ],
        [line('Seus pedidos serão enviados quando a rede voltar.')],
      ),
    }),
  props: propTable<Props>()([
    { name: 'title', type: 'nó', default: '—', description: 'Título.' },
    { name: 'kind', type: 'KIND', default: "'info'", description: 'Significado.' },
    { name: 'artworkIcon', type: 'componente', default: '—', description: 'Ícone.' },
    { name: 'primaryAction', type: '{ label, icon, onClick }', default: '—', description: 'Ação principal.' },
    { name: 'secondaryAction', type: '{ label, icon, onClick }', default: '—', description: 'Segunda ação.' },
  ]),
}
export default doc
