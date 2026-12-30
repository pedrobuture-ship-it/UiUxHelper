import { ColorSwatch, SwatchPicker, SwatchPickerRow, type SwatchPickerProps } from '@fluentui/react-components'
import { useState } from 'react'
import { choice, variant } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const colors = [
  ['#e81123', 'Vermelho'],
  ['#f7630c', 'Laranja'],
  ['#ffb900', 'Amarelo'],
  ['#10893e', 'Verde'],
  ['#0078d4', 'Azul'],
  ['#886ce4', 'Roxo'],
]

type Look = Pick<SwatchPickerProps, 'layout' | 'shape' | 'size' | 'spacing'>

function Swatches({ layout, ...look }: Look) {
  const [value, setValue] = useState('#0078d4')
  const swatches = colors.map(([color, name]) => <ColorSwatch key={color} value={color} color={color} aria-label={name} />)
  return (
    <SwatchPicker {...look} layout={layout} selectedValue={value} onSelectionChange={(_, d) => setValue(d.selectedValue)} aria-label="Cor">
      {layout === 'grid' ? (
        <>
          <SwatchPickerRow>{swatches.slice(0, 3)}</SwatchPickerRow>
          <SwatchPickerRow>{swatches.slice(3)}</SwatchPickerRow>
        </>
      ) : (
        swatches
      )}
    </SwatchPicker>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('shape', 'Formato', 'rounded', { rounded: 'Cantos suaves.', square: 'O padrão.', circular: 'Bolinhas, comuns para cores de tema.' }),
    choice('layout', 'Disposição', 'row', [['row', 'Linha', 'Poucas opções.'], ['grid', 'Grade', 'Muitas opções, em linhas e colunas.']]),
    choice('size', 'Tamanho', 'medium', [['extra-small', 'PP'], ['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    choice('spacing', 'Espaçamento', 'medium', [['small', 'Justo'], ['medium', 'Normal']]),
  ],

  Preview: ({ values }) => (
    <Swatches layout={values.layout as Look['layout']} shape={values.shape as Look['shape']} size={values.size as Look['size']} spacing={values.spacing as Look['spacing']} />
  ),
  Sample: ({ option }) => (
    <SwatchPicker shape={option as Look['shape']} selectedValue="a" aria-label={option}>
      <ColorSwatch value="a" color="#0078d4" aria-label="Azul" />
    </SwatchPicker>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Para escolher <b>uma entre poucas opções visuais</b>, como cores de um tema. Para qualquer cor, use o{' '}
          <b>Color picker</b>.
        </>
      }
      tips={[
        'Cada amostra precisa de um nome acessível: a cor sozinha não basta.',
        'Grades grandes pedem agrupamento ou ordem lógica de cores.',
        'Há também ImageSwatch, para texturas e imagens.',
      ]}
    />
  ),

  code: (v) => {
    const swatch = (i: number) => line(`<ColorSwatch value="${colors[i][0]}" color="${colors[i][0]}" aria-label="${colors[i][1]}" />`)
    const grid = v.layout === 'grid'
    return example({
      imports: ['ColorSwatch', 'SwatchPicker', ...(grid ? ['SwatchPickerRow'] : [])],
      body: jsx(
        'SwatchPicker',
        [str('layout', v.layout, 'row'), str('shape', v.shape, 'square'), str('size', v.size, 'medium'), str('spacing', v.spacing, 'medium'), { text: 'aria-label="Cor"' }],
        grid
          ? [line('<SwatchPickerRow>', 'layout'), ...[0, 1, 2].map((i) => ({ ...swatch(i), text: `  ${swatch(i).text}` })), line('</SwatchPickerRow>'), line('<SwatchPickerRow>'), ...[3, 4, 5].map((i) => ({ ...swatch(i), text: `  ${swatch(i).text}` })), line('</SwatchPickerRow>')]
          : colors.map((_, i) => swatch(i)),
      ),
    })
  },

  props: propTable<SwatchPickerProps>()([
    { name: 'selectedValue', type: 'string', default: '—', description: 'Amostra escolhida.' },
    { name: 'onSelectionChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'layout', type: "'row' | 'grid'", default: "'row'", description: 'Linha ou grade.' },
    { name: 'shape', type: "'rounded' | 'square' | 'circular'", default: "'square'", description: 'Formato das amostras.' },
    { name: 'size', type: "'extra-small' | 'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'spacing', type: "'small' | 'medium'", default: "'medium'", description: 'Espaço entre amostras.' },
  ]),
}

export default doc
