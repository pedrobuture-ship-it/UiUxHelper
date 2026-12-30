import { useState, type Key } from 'react'
import { Segment, SegmentedControl, type SegmentedControlProps } from 'baseui/segmented-control'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const options = [['Agora', '4 min'], ['Agendar', 'até 30 dias'], ['Por hora', '1 a 8 h']] as const

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState<Key>('0')
  return (
    <div style={{ width: 380, maxWidth: '100%', textAlign: 'center' }}>
      <SegmentedControl width="360px" activeKey={active} onChange={({ activeKey }) => setActive(activeKey)} fill={values.fill as SegmentedControlProps['fill']} disabled={values.disabled as boolean}>
        {options.map(([label, hint], i) => (
          <Segment key={String(i)} label={label} description={values.description ? hint : undefined} badge={values.badge && i === 1 ? '2' : undefined} />
        ))}
      </SegmentedControl>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('fill', 'Largura', 'fixed', [['fixed', 'Dividida'], ['intrinsic', 'Do texto']]),
    bool('description', 'Descrição', false, { prop: 'description' }),
    bool('badge', 'Contagem', false, { prop: 'badge' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Alterna entre poucos modos do mesmo conteúdo, como lista e mapa." tips={['De dois a cinco segmentos, todos com o mesmo peso.', 'A troca vale na hora.', 'Para partes diferentes de uma página, use Tabs.', 'Defina width: na largura padrão, textos longos são cortados.']} />,
  code: (v) =>
    example({
      from: 'segmented-control',
      imports: ['Segment', 'SegmentedControl'],
      extraImports: [line("import { useState, type Key } from 'react'")],
      setup: [line("const [active, setActive] = useState<Key>('0')")],
      body: [
        line('<SegmentedControl'),
        line('  activeKey={active}'),
        line('  onChange={({ activeKey }) => setActive(activeKey)}'),
        line('  width="360px"'),
        { key: 'fill', text: `  fill="${v.fill}"` },
        ...(v.disabled ? [{ key: 'disabled', text: '  disabled' }] : []),
        line('>'),
        ...options.map(([label, hint], i) => ({
          key: i === 1 && v.badge ? 'badge' : 'description',
          text: `  <Segment key="${i}" label="${label}"${v.description ? ` description="${hint}"` : ''}${v.badge && i === 1 ? ' badge="2"' : ''} />`,
        })),
        line('</SegmentedControl>'),
      ],
    }),
  props: propTable<SegmentedControlProps>()([
    { name: 'activeKey', type: 'Key', default: "'0'", description: 'Segmento marcado.' },
    { name: 'onChange', type: '({ activeKey }) => void', default: '—', description: 'Troca.' },
    { name: 'fill', type: "'fixed' | 'intrinsic'", default: "'intrinsic'", description: 'Largura dos segmentos.' },
    { name: 'width', type: 'string', default: '—', description: 'Largura do conjunto.' },
    { name: 'height', type: 'string', default: '—', description: 'Altura do conjunto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
