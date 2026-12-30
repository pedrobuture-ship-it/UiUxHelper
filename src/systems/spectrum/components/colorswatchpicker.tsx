import { ColorSwatch, ColorSwatchPicker, type ColorSwatchPickerProps } from '@react-spectrum/s2'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const colors = ['#d7373f', '#da7b11', '#d8c400', '#268e6c', '#1473e6', '#5151d3', '#9256d9', '#222222']

const swatches = colors.map((c) => <ColorSwatch key={c} color={c} />)

const toProps = (v: Values): Omit<ColorSwatchPickerProps, 'children'> => ({
  density: v.density as ColorSwatchPickerProps['density'],
  size: v.size as ColorSwatchPickerProps['size'],
  rounding: v.rounding as ColorSwatchPickerProps['rounding'],
})

const doc: ComponentDoc = {
  controls: [
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal'], ['spacious', 'Folgada']]),
    choice('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G']]),
    choice('rounding', 'Cantos', 'none', [['none', 'Retos'], ['default', 'Arredondados'], ['full', 'Redondos']], { hint: 'Arredondar só numa fileira única.' }),
  ],
  Preview: ({ values }) => (
    <ColorSwatchPicker aria-label="Cor do marcador" defaultValue="#1473e6" {...toProps(values)}>
      {swatches}
    </ColorSwatchPicker>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ColorSwatchPicker escolhe <b>uma cor de uma paleta</b> pronta.
        </>
      }
      sections={[
        {
          title: 'Cantos numa grade',
          good: {
            caption: 'Uma fileira: os cantos podem ser arredondados.',
            node: (
              <ColorSwatchPicker aria-label="Marcador" rounding="full">
                {swatches.slice(0, 5)}
              </ColorSwatchPicker>
            ),
          },
          bad: {
            caption: 'Em várias fileiras, círculos criam manchas nos cruzamentos: use cantos retos.',
            node: (
              <div style={{ width: 160 }}>
                <ColorSwatchPicker aria-label="Marcador" rounding="full">
                  {swatches}
                </ColorSwatchPicker>
              </div>
            ),
          },
        },
      ]}
      tips={['Ofereça um conjunto pequeno e distinto.', 'Para cor livre, combine com ColorArea ou ColorField.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColorSwatch', 'ColorSwatchPicker'],
      body: jsx(
        'ColorSwatchPicker',
        [
          line('aria-label="Cor do marcador"'),
          line('defaultValue="#1473e6"'),
          str('density', v.density, 'regular'),
          str('size', v.size, 'M'),
          str('rounding', v.rounding, 'none'),
        ],
        colors.map((c) => line(`<ColorSwatch color="${c}" />`)),
      ),
    }),
  props: propTable<ColorSwatchPickerProps>()([
    { name: 'value', type: 'string | Color', default: '—', description: 'Cor escolhida (controlado).' },
    { name: 'defaultValue', type: 'string | Color', default: '—', description: 'Cor escolhida no começo.' },
    { name: 'onChange', type: '(color: Color) => void', default: '—', description: 'Chamado na escolha.' },
    { name: 'density', type: "'compact' | 'regular' | 'spacious'", default: "'regular'", description: 'Espaço entre amostras.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L'", default: "'M'", description: 'Tamanho das amostras.' },
    { name: 'rounding', type: "'none' | 'default' | 'full'", default: "'none'", description: 'Cantos.' },
  ]),
}

export default doc
