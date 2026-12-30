import Button from '@cloudscape-design/components/button'
import Tabs, { type TabsProps } from '@cloudscape-design/components/tabs'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const toTabs = (v: Values): TabsProps.Tab[] => [
  { id: 'detalhes', label: 'Detalhes', content: 'Tipo, região e data de criação.' },
  { id: 'metricas', label: 'Métricas', content: 'Gráficos de uso.', dismissible: v.dismissible as boolean, dismissLabel: 'Fechar Métricas' },
  { id: 'alarmes', label: 'Alarmes', content: 'Alarmes configurados.', disabled: v.disabled as boolean, disabledReason: v.disabled ? 'Sem permissão para ver alarmes.' : undefined },
]

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'default', [
      ['default', 'Padrão', 'Abas soltas sobre a página.'],
      ['container', 'Com contêiner', 'Abas dentro de uma caixa.'],
      ['stacked', 'Empilhadas', 'Junto de outros contêineres.'],
    ]),
    bool('disabled', 'Uma aba desativada', false, { prop: 'tabs' }),
    bool('dismissible', 'Aba que fecha', false, { prop: 'tabs' }),
    bool('actions', 'Ação ao lado', false, { prop: 'actions' }),
  ],
  Preview: ({ values }) => (
    <div className="cs-wide">
      <Tabs variant={values.variant as TabsProps['variant']} tabs={toTabs(values)} actions={values.actions ? <Button>Editar</Button> : undefined} ariaLabel="Detalhes da fila" />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Alterna entre <b>categorias de informação</b> na mesma tela, de duas a sete. Para mudar só o formato, use Segmented
          control.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucas abas, nomes curtos.', node: <Tabs ariaLabel="Exemplo" tabs={[{ id: 'a', label: 'Detalhes' }, { id: 'b', label: 'Métricas' }, { id: 'c', label: 'Alarmes' }]} /> },
          bad: { caption: 'Abas demais obrigam a rolar.', node: <Tabs ariaLabel="Exemplo longo" tabs={['Detalhes', 'Métricas', 'Alarmes', 'Tags', 'Acesso', 'Registros', 'Histórico', 'Cobrança', 'Rede'].map((label) => ({ id: label, label }))} /> },
        },
      ]}
      tips={['Se a pessoa fechar todas as abas, mostre um estado vazio com o próximo passo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tabs', ...(v.actions ? ['Button'] : [])],
      body: [
        '<Tabs',
        on('variant', v.variant !== 'default', `  variant="${v.variant}"`),
        '  ariaLabel="Detalhes da fila"',
        on('actions', v.actions, '  actions={<Button>Editar</Button>}'),
        '  tabs={[',
        "    { id: 'detalhes', label: 'Detalhes', content: 'Tipo e região.' },",
        line(`    { id: 'metricas', label: 'Métricas', content: 'Gráficos.'${v.dismissible ? ", dismissible: true, dismissLabel: 'Fechar Métricas'" : ''} },`, v.dismissible ? 'dismissible' : undefined),
        line(`    { id: 'alarmes', label: 'Alarmes', content: 'Alarmes.'${v.disabled ? ", disabled: true, disabledReason: 'Sem permissão.'" : ''} },`, v.disabled ? 'disabled' : undefined),
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<TabsProps>()([
    { name: 'tabs', type: 'ReadonlyArray<{ id; label; content; disabled; dismissible; action }>', default: '—', description: 'As abas e seus conteúdos.' },
    { name: 'activeTabId', type: 'string', default: '—', description: 'Aba ativa, para controlar de fora.' },
    { name: 'onChange', type: '({ detail: { activeTabId } }) => void', default: '—', description: 'Troca de aba.' },
    { name: 'variant', type: "'default' | 'container' | 'stacked'", default: "'default'", description: 'Aparência.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Ações ao lado das abas.' },
    { name: 'fitHeight', type: 'boolean', default: '—', description: 'Ocupa a altura do contêiner.' },
    { name: 'disableContentPaddings', type: 'boolean', default: 'false', description: 'Conteúdo sem margem.' },
    { name: 'keyboardActivationMode', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Se as setas já ativam a aba.' },
  ]),
}

export default doc
