import { useId, useState } from 'react'
import { Badge } from '@astryxdesign/core/Badge'
import { Tab, TabList, TabMenu, type TabListProps } from '@astryxdesign/core/TabList'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, useStateImport, type Size } from '../kit'

const tabs = [
  ['resumo', 'Resumo'],
  ['pedidos', 'Pedidos'],
  ['notas', 'Notas'],
] as const

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('resumo')
  const panel = useId()
  // role="tablist" só admite abas: com o menu na faixa, vale o padrão de navegação.
  const asTabs = !values.menu
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <TabList value={value} onChange={setValue} size={values.size as Size} layout={values.layout as TabListProps['layout']} hasDivider={values.hasDivider as boolean} role={asTabs ? 'tablist' : undefined}>
        {tabs.map(([id, label]) => (
          <Tab key={id} value={id} label={label} panelId={asTabs ? panel : undefined} endContent={values.badge && id === 'pedidos' ? <Badge label="3" /> : undefined} />
        ))}
        {values.menu && <TabMenu label="Mais" options={[{ value: 'anexos', label: 'Anexos' }, { value: 'historico', label: 'Histórico' }]} />}
      </TabList>
      <div id={panel} role={asTabs ? 'tabpanel' : undefined} style={{ padding: 12 }}>
        Conteúdo de “{value}”.
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    sizes(),
    choice('layout', 'Largura', 'hug', [['hug', 'Do texto'], ['fill', 'Preencher']]),
    bool('hasDivider', 'Linha embaixo', true),
    bool('badge', 'Contador', false, { prop: 'endContent' }),
    bool('menu', 'Menu "Mais"', false, { prop: 'TabMenu', hint: 'Com o menu, a faixa não usa role="tablist".' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>TabList troca entre <b>vistas relacionadas</b> sem sair da página.</>}
      sections={[
        {
          title: 'Abas não são etapas',
          good: { caption: 'Assuntos paralelos, em qualquer ordem.', node: <TabList value="a" onChange={() => {}}><Tab value="a" label="Perfil" /><Tab value="b" label="Segurança" /></TabList> },
          bad: { caption: 'Um passo a passo pede Stepper.', node: <TabList value="a" onChange={() => {}}><Tab value="a" label="1. Dados" /><Tab value="b" label="2. Pagamento" /></TabList> },
        },
      ]}
      tips={['Mais de seis a oito abas: agrupe num TabMenu.', 'Para escolher um valor, e não uma vista, use SegmentedControl.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tab', 'TabList', ...(v.menu ? ['TabMenu'] : []), ...(v.badge ? ['Badge'] : [])],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('resumo')", ''],
      body: jsx(
        'TabList',
        [line('value={value}'), line('onChange={setValue}'), str('size', v.size, 'md'), str('layout', v.layout, 'hug'), flag('hasDivider', v.hasDivider)],
        [
          line('<Tab value="resumo" label="Resumo" />'),
          line(v.badge ? '<Tab value="pedidos" label="Pedidos" endContent={<Badge label="3" />} />' : '<Tab value="pedidos" label="Pedidos" />', 'badge'),
          ...(v.menu ? [line("<TabMenu label=\"Mais\" options={[{ value: 'anexos', label: 'Anexos' }]} />", 'menu')] : []),
        ],
      ),
    }),
  props: propTable<TabListProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Aba escolhida.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Troca de aba.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Tab e TabMenu.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'layout', type: "'hug' | 'fill'", default: "'hug'", description: 'Largura das abas.' },
    { name: 'hasDivider', type: 'boolean', default: 'false', description: 'Linha embaixo.' },
    { name: 'role', type: "'tablist'", default: '—', description: 'Padrão de abas do WAI-ARIA, para painéis; só com Tab dentro, sem TabMenu.' },
    { name: 'overflow', type: "'auto' | 'scroll' | 'visible'", default: "'auto'", description: 'Quando as abas não cabem.' },
  ]),
}

export default doc
