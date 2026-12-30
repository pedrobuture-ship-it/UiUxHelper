import { ColorPicker, ColorPickerPanel, type ColorPickerProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const SWATCHES = ['#0052d9', '#2ba471', '#e37318', '#d54941', '#834ec2']

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState('#0052d9')
  const shared = {
    value,
    onChange: (next: string) => setValue(next),
    format: v.format as ColorPickerProps['format'],
    colorModes: (v.gradient ? ['monochrome', 'linear-gradient'] : ['monochrome']) as ColorPickerProps['colorModes'],
    enableAlpha: v.alpha as boolean,
    swatchColors: v.swatches ? SWATCHES : null,
    recentColors: null,
    disabled: v.disabled as boolean,
  }
  if (v.panel) return <ColorPickerPanel {...shared} />
  return (
    <div className="td-field">
      <ColorPicker {...shared} clearable={v.clearable as boolean} borderless={v.borderless as boolean} inputProps={{ autoWidth: false }} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('panel', 'Painel aberto', false, { hint: 'ColorPickerPanel, sem a caixa de entrada.' }),
    select('format', 'Formato', 'HEX', [['HEX'], ['HEX8'], ['RGB'], ['RGBA'], ['HSL'], ['HSLA'], ['HSV'], ['CMYK'], ['CSS']], { prop: 'format' }),
    bool('gradient', 'Aceitar degradê', false, { prop: 'colorModes' }),
    bool('alpha', 'Transparência', false, { prop: 'enableAlpha' }),
    bool('swatches', 'Cores prontas', true, { prop: 'swatchColors' }),
    bool('clearable', 'Botão de limpar'),
    bool('borderless', 'Sem borda'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.panel)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>ColorPicker serve para a pessoa <b>escolher a cor</b> de uma forma, de um texto ou de outro elemento editável.</>}
      sections={[
        {
          title: 'Cores da marca à mão',
          good: { caption: 'Amostras prontas resolvem o caso comum num clique.', node: <ColorPickerPanel defaultValue="#2ba471" colorModes={['monochrome']} swatchColors={SWATCHES} recentColors={null} style={{ transform: 'scale(0.8)', transformOrigin: 'top left', marginBottom: -60 }} /> },
          bad: { caption: 'Só o espectro: repetir a mesma cor fica difícil.', node: <ColorPickerPanel defaultValue="#2ba471" colorModes={['monochrome']} swatchColors={null} recentColors={null} style={{ transform: 'scale(0.8)', transformOrigin: 'top left', marginBottom: -40 }} /> },
        },
      ]}
      tips={['Em editores, a diretriz põe o seletor numa barra lateral, separado da área de conteúdo.', 'Se o painel flutuar, deixe arrastar para não cobrir o que está sendo editado.']}
    />
  ),
  code: (v) => {
    const tag = v.panel ? 'ColorPickerPanel' : 'ColorPicker'
    return example({
      imports: [tag],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines("const [color, setColor] = useState('#0052d9')"),
      body: jsx(tag, [
        line('value={color}'),
        line('onChange={(next) => setColor(next)}'),
        str('format', v.format, 'RGB'),
        raw('gradient', !v.gradient, "colorModes={['monochrome']}"),
        flag('alpha', v.alpha, 'enableAlpha'),
        line(v.swatches ? "swatchColors={['#0052d9', '#2ba471', '#e37318']}" : 'swatchColors={null}', 'swatches'),
        line('recentColors={null}'),
        raw('clearable', v.clearable && !v.panel, 'clearable'),
        raw('borderless', v.borderless && !v.panel, 'borderless'),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<ColorPickerProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Cor (ou defaultValue).' },
    { name: 'format', type: "'HEX' | 'RGB' | 'HSL' | 'HSV' | 'CMYK' | 'CSS' | …", default: "'RGB'", description: 'Como o valor é escrito.' },
    { name: 'colorModes', type: "('monochrome' | 'linear-gradient')[]", default: 'os dois', description: 'Cor única, degradê ou ambos.' },
    { name: 'enableAlpha', type: 'boolean', default: 'false', description: 'Canal de transparência.' },
    { name: 'swatchColors', type: 'string[] | null', default: '—', description: 'Amostras; null esconde.' },
    { name: 'recentColors', type: 'string[] | boolean | null', default: '[]', description: 'Usadas há pouco; null esconde.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Mudou a cor.' },
  ]),
}

export default doc
