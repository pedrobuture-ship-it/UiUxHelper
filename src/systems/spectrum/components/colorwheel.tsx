import { ColorWheel, type ColorWheelProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, raw } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): ColorWheelProps => ({ size: Number(v.size), isDisabled: v.isDisabled as boolean })

const doc: ComponentDoc = {
  controls: [range('size', 'Diâmetro', 192, [175, 300, 1]), bool('isDisabled', 'Desativado')],
  Preview: ({ values }) => <ColorWheel {...toProps(values)} defaultValue="hsl(200, 100%, 50%)" />,
  Usage: () => (
    <Usage
      intro={
        <>
          ColorWheel escolhe a <b>matiz num círculo</b>. Combina com uma <b>ColorArea</b> no centro para saturação e brilho.
        </>
      }
      sections={[
        {
          title: 'Quando usar o círculo',
          good: { caption: 'Numa ferramenta de criação, escolhendo a matiz.', node: <ColorWheel defaultValue="hsl(200, 100%, 50%)" /> },
          bad: { caption: 'Para escolher entre seis cores fixas, mostre as seis (ColorSwatchPicker).', node: <ColorWheel defaultValue="hsl(0, 100%, 50%)" /> },
        },
      ]}
      tips={['O diâmetro mínimo é 175 pontos.', 'Mostre a cor escolhida numa amostra.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColorWheel'],
      body: jsx('ColorWheel', [line('defaultValue="hsl(200, 100%, 50%)"'), raw('size', v.size !== 192, `size={${v.size}}`), flag('isDisabled', v.isDisabled)]),
    }),
  props: propTable<ColorWheelProps>()([
    { name: 'value', type: 'string | Color', default: '—', description: 'Cor, quando controlado.' },
    { name: 'defaultValue', type: 'string | Color', default: 'vermelho', description: 'Cor inicial.' },
    { name: 'onChange', type: '(color: Color) => void', default: '—', description: 'Chamado enquanto se arrasta.' },
    { name: 'onChangeEnd', type: '(color: Color) => void', default: '—', description: 'Chamado ao soltar.' },
    { name: 'size', type: 'number', default: '192', description: 'Diâmetro (mínimo 175).' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
