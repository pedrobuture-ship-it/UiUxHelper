import { ColorSlider, type ColorSliderProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const space = (channel: unknown) => (['red', 'green', 'blue'].includes(String(channel)) ? ('rgb' as const) : ('hsb' as const))

const toProps = (v: Values): ColorSliderProps => ({
  channel: v.channel as ColorSliderProps['channel'],
  colorSpace: space(v.channel),
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Canal da cor',
  orientation: v.orientation as 'horizontal' | 'vertical',
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    choice('channel', 'Canal', 'hue', [
      ['hue', 'Matiz'],
      ['saturation', 'Saturação'],
      ['brightness', 'Brilho'],
      ['red', 'Vermelho'],
      ['green', 'Verde'],
      ['blue', 'Azul'],
      ['alpha', 'Opacidade'],
    ]),
    txt('label', 'Rótulo', 'Cor do tema'),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <ColorSlider key={String(values.channel) + (values.label ? 'r' : '')} {...toProps(values)} defaultValue="#e4572e" />,
  Usage: () => (
    <Usage
      intro={
        <>
          ColorSlider ajusta <b>um canal</b> de uma cor: matiz, saturação, opacidade. A trilha mostra o resultado de cada posição.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Diz o que se ajusta.', node: <ColorSlider channel="hue" defaultValue="hsl(10, 80%, 55%)" label="Matiz do fundo" /> },
          bad: {
            caption: 'Trilhas sem nome de grupo nem de canal à vista.',
            node: (
              <>
                <ColorSlider channel="red" defaultValue="#e4572e" aria-label="1" />
                <ColorSlider channel="green" defaultValue="#e4572e" aria-label="2" />
              </>
            ),
          },
        },
      ]}
      tips={['Com vários controles, um rótulo de grupo (RGB, HSB) pode bastar.', 'Mostre a cor resultante numa amostra ou na própria tela.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColorSlider'],
      body: jsx('ColorSlider', [
        str('channel', v.channel),
        str('channel', space(v.channel), '', 'colorSpace'),
        line('defaultValue="#e4572e"'),
        v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Canal da cor"' },
        str('orientation', v.orientation, 'horizontal'),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<ColorSliderProps>()([
    { name: 'channel', type: 'ColorChannel', default: '—', description: 'Canal ajustado.' },
    { name: 'colorSpace', type: "'rgb' | 'hsl' | 'hsb'", default: 'o da cor', description: 'Espaço de cor.' },
    { name: 'value', type: 'string | Color', default: '—', description: 'Cor, quando controlado.' },
    { name: 'defaultValue', type: 'string | Color', default: '—', description: 'Cor inicial.' },
    { name: 'onChange', type: '(color: Color) => void', default: '—', description: 'Chamado enquanto se arrasta.' },
    { name: 'label', type: 'string', default: 'o nome do canal', description: 'Rótulo.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
