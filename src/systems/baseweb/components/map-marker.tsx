import { ArrowUp, Search } from 'baseui/icon'
import { FixedMarker, FloatingMarker, type FixedMarkerProps, type FloatingMarkerProps } from 'baseui/map-marker'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Marcador', 'FixedMarker', [['FixedMarker', 'Fixo', 'Preso a um ponto do mapa.'], ['FloatingMarker', 'Flutuante', 'Etiqueta ao lado do ponto.']], { prop: false }),
    txt('label', 'Texto', 'Embarque'),
    choice('needle', 'Haste', 'medium', [['none', 'Sem'], ['short', 'Curta'], ['medium', 'Média'], ['tall', 'Longa']], { hint: 'Só no fixo.' }),
    choice('kind', 'Cor', 'default', [['default', 'Padrão'], ['accent', 'Destaque'], ['negative', 'Problema']], { hint: 'Só no fixo.' }),
    bool('icon', 'Ícone', false, { prop: 'startEnhancer' }),
    bool('dragging', 'Sendo arrastado', false, { hint: 'Só no fixo.' }),
  ],
  Preview: ({ values }) => {
    const icon = values.icon ? ({ size }: { size: number }) => <Search size={size} /> : undefined
    return (
      <div style={{ width: 320, height: 160, display: 'grid', placeItems: 'center', borderRadius: 8, background: 'repeating-linear-gradient(45deg, #8884 0 1px, transparent 1px 22px), repeating-linear-gradient(-45deg, #8884 0 1px, transparent 1px 34px)' }}>
        {values.type === 'FixedMarker' ? (
          <FixedMarker label={String(values.label)} size="medium" needle={values.needle as FixedMarkerProps['needle']} kind={values.kind as FixedMarkerProps['kind']} dragging={values.dragging as boolean} startEnhancer={icon} />
        ) : (
          <FloatingMarker label={String(values.label)} secondaryLabel="4 min" size={'medium' as FloatingMarkerProps['size']} startEnhancer={icon} endEnhancer={({ size }) => <ArrowUp size={size} />} />
        )}
      </div>
    )
  },
  Usage: () => <Usage intro="Marcadores para mapas: pontos fixos, etiquetas flutuantes e a posição da pessoa." tips={['São só o desenho: o mapa e a posição ficam por conta da sua biblioteca de mapas.', 'Texto curto, para não cobrir as ruas.', 'O fundo quadriculado daqui é um enfeite, não um mapa.']} />,
  code: (v) => {
    const fixed = v.type === 'FixedMarker'
    return example({
      from: 'map-marker',
      imports: [String(v.type)],
      extraImports: [!!v.icon && { key: 'icon', text: "import { Search } from 'baseui/icon'" }],
      body: jsx(String(v.type), [
        str('label', v.label, ''),
        !fixed && { key: 'type', text: 'secondaryLabel="4 min"' },
        { key: 'type', text: 'size="medium"' },
        fixed && str('needle', v.needle, 'medium'),
        fixed && str('kind', v.kind, 'default'),
        !!v.icon && { key: 'icon', text: 'startEnhancer={({ size }) => <Search size={size} />}' },
        fixed && flag('dragging', v.dragging),
      ]),
    })
  },
  props: propTable<FixedMarkerProps>()([
    { name: 'label', type: 'nó', default: '—', description: 'Texto.' },
    { name: 'size', type: 'PINHEAD_SIZES_SHAPES', default: "'medium'", description: 'Tamanho e forma da cabeça.' },
    { name: 'needle', type: 'NEEDLE_SIZES', default: "'medium'", description: 'Haste.' },
    { name: 'kind', type: 'KIND', default: "'default'", description: 'Cor.' },
    { name: 'startEnhancer', type: 'componente', default: '—', description: 'Ícone antes do texto.' },
    { name: 'endEnhancer', type: 'componente', default: '—', description: 'Ícone depois do texto.' },
    { name: 'dragging', type: 'boolean', default: 'false', description: 'Levanta o marcador e mostra a sombra.' },
  ]),
}
export default doc
