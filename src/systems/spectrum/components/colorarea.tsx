import { ColorArea, type ColorAreaProps, ColorSwatch, parseColor } from '@react-spectrum/s2'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const channels: Record<string, { space: 'rgb' | 'hsl' | 'hsb'; x: 'red' | 'saturation'; y: 'green' | 'lightness' | 'brightness' }> = {
  hsb: { space: 'hsb', x: 'saturation', y: 'brightness' },
  hsl: { space: 'hsl', x: 'saturation', y: 'lightness' },
  rgb: { space: 'rgb', x: 'red', y: 'green' },
}

function Demo({ space, isDisabled }: { space: string; isDisabled?: boolean }) {
  const [color, setColor] = useState(parseColor('#9b80ff'))
  const c = channels[space]
  return (
    <>
      <ColorArea value={color} onChange={setColor} colorSpace={c.space} xChannel={c.x} yChannel={c.y} isDisabled={isDisabled} />
      <ColorSwatch color={color} />
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('space', 'Canais', 'hsb', [['hsb', 'HSB'], ['hsl', 'HSL'], ['rgb', 'RGB']], { prop: 'colorSpace' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="row">
      <Demo key={String(values.space)} space={String(values.space)} isDisabled={values.isDisabled as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ColorArea é o <b>plano de cores</b>: cada direção ajusta um canal. Costuma vir com um controle para o terceiro canal.
        </>
      }
      sections={[
        {
          title: 'Mostrar a cor escolhida',
          good: { caption: 'Uma amostra ao lado muda junto.', node: <Demo space="hsb" /> },
          bad: { caption: 'Sem amostra, o puxador esconde justamente a cor.', node: <ColorArea defaultValue="#9b80ff" /> },
        },
      ]}
      tips={['Ofereça também um ColorField para quem já tem o código da cor.', 'Deixe folga em volta quando a área ficar dentro de um ColorWheel.']}
    />
  ),
  code: (v) => {
    const c = channels[String(v.space)]
    return example({
      imports: ['ColorArea', 'ColorSwatch', 'parseColor'],
      extraImports: [useStateImport],
      setup: [line("const [color, setColor] = useState(parseColor('#9b80ff'))")],
      body: [
        line('<>'),
        ...jsx('ColorArea', [
          line('value={color}'),
          line('onChange={setColor}'),
          str('space', c.space, '', 'colorSpace'),
          str('space', c.x, '', 'xChannel'),
          str('space', c.y, '', 'yChannel'),
          flag('isDisabled', v.isDisabled),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('  <ColorSwatch color={color} />'),
        line('</>'),
      ],
    })
  },
  props: propTable<ColorAreaProps>()([
    { name: 'value', type: 'string | Color', default: '—', description: 'Cor, quando controlado.' },
    { name: 'defaultValue', type: 'string | Color', default: '—', description: 'Cor inicial.' },
    { name: 'onChange', type: '(color: Color) => void', default: '—', description: 'Chamado enquanto se arrasta.' },
    { name: 'onChangeEnd', type: '(color: Color) => void', default: '—', description: 'Chamado ao soltar.' },
    { name: 'colorSpace', type: "'rgb' | 'hsl' | 'hsb'", default: 'o da cor', description: 'Espaço de cor.' },
    { name: 'xChannel', type: 'ColorChannel', default: '—', description: 'Canal da horizontal.' },
    { name: 'yChannel', type: 'ColorChannel', default: '—', description: 'Canal da vertical.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
