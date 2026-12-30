import { AlphaSlider, ColorArea, ColorPicker, ColorSlider, type ColorPickerProps } from '@fluentui/react-components'
import { useState } from 'react'
import { bool, choice } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

function Picker({ shape, alpha }: { shape: ColorPickerProps['shape']; alpha: boolean }) {
  const [color, setColor] = useState({ h: 201, s: 0.74, v: 0.91, a: 1 })
  return (
    <div className="stack" style={{ width: 260 }}>
      <ColorPicker color={color} shape={shape} onColorChange={(_, data) => setColor((c) => ({ ...c, ...data.color }))}>
        <ColorArea style={{ width: '100%', height: 130, minHeight: 0 }} inputX={{ 'aria-label': 'Saturação' }} inputY={{ 'aria-label': 'Brilho' }} />
        <ColorSlider aria-label="Matiz" />
        {alpha && <AlphaSlider aria-label="Opacidade" />}
      </ColorPicker>
      <span>
        hsv({Math.round(color.h)}, {Math.round(color.s * 100)}%, {Math.round(color.v * 100)}%)
      </span>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('shape', 'Formato', 'rounded', [['rounded', 'Arredondado'], ['square', 'Reto']]),
    bool('alpha', 'Opacidade', false, { prop: false, hint: 'Acrescenta o AlphaSlider.' }),
  ],

  Preview: ({ values }) => <Picker shape={values.shape as ColorPickerProps['shape']} alpha={values.alpha as boolean} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para escolher <b>qualquer cor</b>. Se as cores permitidas são poucas, o <b>Swatch picker</b> é mais rápido e
          evita escolhas ruins.
        </>
      }
      tips={[
        'Dê nome acessível à área e a cada controle deslizante.',
        'Mostre o valor da cor em texto, para quem precisa copiar ou não distingue cores.',
        'Só ofereça opacidade se ela tiver efeito de verdade.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: [...(v.alpha ? ['AlphaSlider'] : []), 'ColorArea', 'ColorPicker', 'ColorSlider'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [color, setColor] = useState({ h: 201, s: 0.74, v: 0.91, a: 1 })'), line('')],
      body: jsx(
        'ColorPicker',
        [{ text: 'color={color}' }, str('shape', v.shape, 'rounded'), { text: 'onColorChange={(_, data) => setColor((c) => ({ ...c, ...data.color }))}' }],
        [
          line("<ColorArea inputX={{ 'aria-label': 'Saturação' }} inputY={{ 'aria-label': 'Brilho' }} />"),
          line('<ColorSlider aria-label="Matiz" />'),
          ...(v.alpha ? [line('<AlphaSlider aria-label="Opacidade" />', 'alpha')] : []),
        ],
      ),
    }),

  props: propTable<ColorPickerProps>()([
    { name: 'color', type: '{ h, s, v, a }', default: '—', description: 'Cor atual, em HSV.' },
    { name: 'onColorChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'shape', type: "'rounded' | 'square'", default: "'rounded'", description: 'Formato.' },
  ]),
}

export default doc
