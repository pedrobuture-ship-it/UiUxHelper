import { useState, type Key } from 'react'
import { Calendar, Menu, Search } from 'baseui/icon'
import { Tab, Tabs, type TabsProps } from 'baseui/tabs-motion'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const tabs = [
  ['Buscar', Search, 'Search', 'Escolha o destino.'],
  ['Agenda', Calendar, 'Calendar', 'Suas viagens marcadas.'],
  ['Opções', Menu, 'Menu', 'Preferências da conta.'],
] as const

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState<Key>('0')
  return (
    <div style={{ width: 380, maxWidth: '100%' }}>
      <Tabs activeKey={active} onChange={(e) => setActive(e.activeKey)} fill={values.fill as TabsProps['fill']} orientation={values.orientation as TabsProps['orientation']} activateOnFocus>
        {tabs.map(([title, Glyph, , text], i) => (
          <Tab key={String(i)} title={title} artwork={values.artwork ? ({ size }) => <Glyph size={size} /> : undefined} disabled={i === 2 && (values.disabled as boolean)}>
            {text}
          </Tab>
        ))}
      </Tabs>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    choice('fill', 'Largura', 'intrinsic', [['intrinsic', 'Do texto'], ['fixed', 'Dividida']]),
    bool('artwork', 'Ícones', false, { prop: 'artwork' }),
    bool('disabled', 'Desativar a última'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Abas alternam partes do mesmo assunto sem sair da página."
      tips={['Textos curtos, de uma ou duas palavras.', 'Não esconda numa aba algo que a pessoa precisa comparar com outra.', 'Esta é a versão animada (baseui/tabs-motion), a indicada pela biblioteca.']}
    />
  ),
  code: (v) =>
    example({
      from: 'tabs-motion',
      imports: ['Tab', 'Tabs'],
      extraImports: [line("import { useState, type Key } from 'react'"), !!v.artwork && { key: 'artwork', text: `import { ${tabs.map((t) => t[2]).join(', ')} } from 'baseui/icon'` }],
      setup: [line("const [active, setActive] = useState<Key>('0')")],
      body: [
        line('<Tabs'),
        line('  activeKey={active}'),
        line('  onChange={(e) => setActive(e.activeKey)}'),
        ...(v.orientation !== 'horizontal' ? [{ key: 'orientation', text: '  orientation="vertical"' }] : []),
        ...(v.fill !== 'intrinsic' ? [{ key: 'fill', text: '  fill="fixed"' }] : []),
        line('  activateOnFocus'),
        line('>'),
        ...tabs.map(([title, , icon, text], i) => {
          const off = i === 2 && v.disabled
          return { key: off ? 'disabled' : 'artwork', text: `  <Tab title="${title}"${v.artwork ? ` artwork={({ size }) => <${icon} size={size} />}` : ''}${off ? ' disabled' : ''}>${text}</Tab>` }
        }),
        line('</Tabs>'),
      ],
    }),
  props: propTable<TabsProps>()([
    { name: 'activeKey', type: 'Key', default: "'0'", description: 'Aba aberta.' },
    { name: 'onChange', type: '({ activeKey }) => void', default: '—', description: 'Troca.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'fill', type: "'intrinsic' | 'fixed'", default: "'intrinsic'", description: 'Largura das abas.' },
    { name: 'activateOnFocus', type: 'boolean', default: 'true', description: 'As setas já trocam de aba.' },
    { name: 'renderAll', type: 'boolean', default: 'false', description: 'Mantém todas montadas.' },
    { name: 'endEnhancer', type: 'nó', default: '—', description: 'Conteúdo no fim da faixa.' },
  ]),
}
export default doc
