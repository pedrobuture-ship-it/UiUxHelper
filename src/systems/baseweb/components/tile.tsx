import { useState } from 'react'
import { Calendar, Search, Upload } from 'baseui/icon'
import { Tile, TILE_KIND, TileGroup, type TileProps } from 'baseui/tile'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const options = [['Agora', Search, 'Search'], ['Agendar', Calendar, 'Calendar'], ['Enviar', Upload, 'Upload']] as const

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<number[]>([0])
  const multi = values.mode === 'multi'
  return (
    <TileGroup
      kind={multi ? 'multiSelectLive' : 'singleSelect'}
      selected={multi ? selected : selected[0]}
      disabled={values.disabled as boolean}
      onClick={(_, i) => setSelected(multi ? (selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i]) : [i])}
    >
      {options.map(([label, Glyph]) => (
        <Tile key={label} tileKind={TILE_KIND.selection} label={label} headerAlignment={values.align as TileProps['headerAlignment']} bodyAlignment={values.align as TileProps['bodyAlignment']} leadingContent={() => <Glyph size={28} />} />
      ))}
    </TileGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Seleção', 'single', [['single', 'Uma'], ['multi', 'Várias']], { prop: 'kind' }),
    choice('align', 'Alinhamento', 'left', [['left', 'Esquerda'], ['center', 'Centro'], ['right', 'Direita']], { prop: 'headerAlignment' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.mode)} values={values} />,
  Usage: () => <Usage intro="Bloco grande e clicável para escolher uma opção ou abrir uma área, com espaço para um ícone." tips={['Bom para poucas opções que merecem destaque.', 'Para uma ação simples, use tileKind action.']} />,
  code: (v) => {
    const multi = v.mode === 'multi'
    return example({
      from: 'tile',
      imports: ['Tile', 'TILE_KIND', 'TileGroup'],
      extraImports: [line("import { useState } from 'react'"), line(`import { ${options.map((o) => o[2]).join(', ')} } from 'baseui/icon'`)],
      setup: [{ key: 'mode', text: multi ? 'const [selected, setSelected] = useState<number[]>([0])' : 'const [selected, setSelected] = useState(0)' }],
      body: [
        line('<TileGroup'),
        { key: 'mode', text: `  kind="${multi ? 'multiSelectLive' : 'singleSelect'}"` },
        line('  selected={selected}'),
        { key: 'mode', text: multi ? '  onClick={(_, i) => setSelected(selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i])}' : '  onClick={(_, i) => setSelected(i)}' },
        ...(v.disabled ? [{ key: 'disabled', text: '  disabled' }] : []),
        line('>'),
        ...options.map(([label, , icon]) => ({
          key: 'align',
          text: `  <Tile tileKind={TILE_KIND.selection} label="${label}"${v.align !== 'left' ? ` headerAlignment="${v.align}" bodyAlignment="${v.align}"` : ''} leadingContent={() => <${icon} size={28} />} />`,
        })),
        line('</TileGroup>'),
      ],
    })
  },
  props: propTable<TileProps>()([
    { name: 'tileKind', type: "'selection' | 'action'", default: 'obrigatório', description: 'Escolha ou ação.' },
    { name: 'label', type: 'string | componente', default: '—', description: 'Texto.' },
    { name: 'leadingContent', type: 'componente', default: '—', description: 'Conteúdo do alto, no começo.' },
    { name: 'trailingContent', type: 'componente', default: '—', description: 'Conteúdo do alto, no fim.' },
    { name: 'headerAlignment', type: 'ALIGNMENT', default: "'left'", description: 'Alinha o alto.' },
    { name: 'bodyAlignment', type: 'ALIGNMENT', default: "'left'", description: 'Alinha o texto.' },
    { name: 'selected', type: 'boolean', default: 'false', description: 'Marcado. O TileGroup cuida disso.' },
    { name: 'onClick', type: '(evento) => void', default: '—', description: 'Clique.' },
  ]),
}
export default doc
