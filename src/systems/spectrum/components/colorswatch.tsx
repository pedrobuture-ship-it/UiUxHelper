import { ColorSwatch, type ColorSwatchProps } from '@react-spectrum/s2'
import { jsx, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): ColorSwatchProps => ({
  color: String(v.color),
  size: v.size as ColorSwatchProps['size'],
  rounding: v.rounding as ColorSwatchProps['rounding'],
})

const doc: ComponentDoc = {
  controls: [
    choice('color', 'Cor', '#1473e6', [['#1473e6', 'Azul'], ['#e4572e', 'Coral'], ['#0b8f6a', 'Verde'], ['#1473e655', 'Transparente'], ['#00000000', 'Sem cor']]),
    choice('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G']]),
    choice('rounding', 'Cantos', 'default', [['default', 'Padrão'], ['none', 'Retos'], ['full', 'Redondos']]),
    txt('colorName', 'Nome da cor', '', { hint: 'Lido por leitores de tela no lugar do nome calculado.' }),
  ],
  Preview: ({ values }) => <ColorSwatch {...toProps(values)} colorName={String(values.colorName) || undefined} />,
  Usage: () => (
    <Usage
      intro={
        <>
          ColorSwatch <b>mostra uma cor</b>. Não é um controle: para escolher, use <b>ColorSwatchPicker</b>.
        </>
      }
      sections={[
        {
          title: 'Cor e nome',
          good: {
            caption: 'O nome acompanha a amostra: ninguém depende só de enxergar a cor.',
            node: (
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <ColorSwatch color="#0b8f6a" colorName="Verde folha" /> Verde folha
              </span>
            ),
          },
          bad: { caption: 'Só a cor, sem dizer o que representa.', node: <ColorSwatch color="#0b8f6a" /> },
        },
      ]}
      tips={['Em vez de mostrar cores indisponíveis desativadas, esconda-as quando der.', 'A transparência aparece sobre um xadrez.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColorSwatch'],
      body: jsx('ColorSwatch', [str('color', v.color), str('size', v.size, 'M'), str('rounding', v.rounding, 'default'), str('colorName', v.colorName, '')]),
    }),
  props: propTable<ColorSwatchProps>()([
    { name: 'color', type: 'string | Color', default: '—', description: 'Cor mostrada.' },
    { name: 'colorName', type: 'string', default: 'calculado', description: 'Nome lido pelo leitor de tela.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L'", default: "'M'", description: 'Tamanho.' },
    { name: 'rounding', type: "'default' | 'none' | 'full'", default: "'default'", description: 'Cantos.' },
  ]),
}

export default doc
