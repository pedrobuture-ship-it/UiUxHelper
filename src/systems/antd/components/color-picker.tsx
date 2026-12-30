import { ColorPicker, type ColorPickerProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type Size, disabledDoc, example, lines, sizeControl, sizeDoc } from '../kit'

const presets = [{ label: 'Sugeridas', colors: ['#1677ff', '#52c41a', '#faad14', '#ff4d4f', '#722ed1'] }]

const doc: ComponentDoc = {
  controls: [
    choice('format', 'Formato', 'hex', [['hex', 'HEX'], ['rgb', 'RGB'], ['hsb', 'HSB']], { prop: 'defaultFormat' }),
    choice('mode', 'Preenchimento', 'single', [
      ['single', 'Cor sólida'],
      ['gradient', 'Degradê'],
    ]),
    choice('trigger', 'Abre com', 'click', [
      ['click', 'Clique'],
      ['hover', 'Mouse'],
    ]),
    sizeControl(),
    bool('showText', 'Mostrar o valor'),
    bool('presets', 'Cores sugeridas'),
    bool('disabledAlpha', 'Sem transparência'),
    bool('allowClear', 'Permitir limpar'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <ColorPicker
      key={`${v.mode}-${v.format}`}
      aria-label="Cor da etiqueta"
      defaultValue={v.mode === 'gradient' ? [{ color: '#1677ff', percent: 0 }, { color: '#52c41a', percent: 100 }] : '#1677ff'}
      defaultFormat={v.format as ColorPickerProps['defaultFormat']}
      mode={v.mode as 'single'}
      trigger={v.trigger as 'click'}
      size={v.size as Size}
      showText={v.showText as boolean}
      presets={v.presets ? presets : undefined}
      disabledAlpha={v.disabledAlpha as boolean}
      allowClear={v.allowClear as boolean}
      disabled={v.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Para a pessoa escolher uma cor <b>livre</b>: espectro, transparência, valor digitado e sugestões.</>}
      sections={[
        {
          title: 'Liberdade na medida',
          good: { caption: 'Cor da marca do cliente: qualquer valor vale.', node: <ColorPicker aria-label="Cor da marca" showText defaultValue="#722ed1" /> },
          bad: { caption: 'Se só há quatro cores permitidas, ofereça um grupo de rádio.', node: <p>Espectro para escolher entre 4 opções</p> },
        },
      ]}
      tips={['Guarde o objeto Color devolvido, não o texto, para não perder precisão entre formatos.', 'Mostre o valor em texto para quem não distingue tons.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ColorPicker'],
      setup: v.presets ? [line("const presets = [{ label: 'Sugeridas', colors: ['#1677ff', '#52c41a', '#faad14'] }]", 'presets'), ...lines('')] : [],
      body: jsx('ColorPicker', [
        line(v.mode === 'gradient' ? "defaultValue={[{ color: '#1677ff', percent: 0 }, { color: '#52c41a', percent: 100 }]}" : 'defaultValue="#1677ff"', 'mode'),
        str('format', v.format, 'hex', 'defaultFormat'),
        str('mode', v.mode, 'single'),
        str('trigger', v.trigger, 'click'),
        str('size', v.size, 'medium'),
        flag('showText', v.showText),
        flag('presets', v.presets, 'presets={presets}'),
        flag('disabledAlpha', v.disabledAlpha),
        flag('allowClear', v.allowClear),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<ColorPickerProps>()([
    { name: 'value', type: 'string | Color | degradê', default: '—', description: 'Cor controlada.' },
    { name: 'defaultFormat', type: "'hex' | 'rgb' | 'hsb'", default: "'hex'", description: 'Formato inicial do campo.' },
    { name: 'mode', type: "'single' | 'gradient' | ambos", default: "'single'", description: 'Cor sólida ou degradê.' },
    { name: 'showText', type: 'boolean | (color) => ReactNode', default: '—', description: 'Valor ao lado da amostra.' },
    { name: 'presets', type: '{ label, colors }[]', default: '—', description: 'Cores sugeridas.' },
    { name: 'trigger', type: "'click' | 'hover'", default: "'click'", description: 'O que abre o painel.' },
    { name: 'disabledAlpha', type: 'boolean', default: '—', description: 'Esconde a transparência.' },
    { name: 'allowClear', type: 'boolean', default: 'false', description: 'Permite ficar sem cor.' },
    { name: 'onChange', type: '(color, css) => void', default: '—', description: 'Mudou a cor.' },
    { name: 'onChangeComplete', type: '(color) => void', default: '—', description: 'Terminou de escolher.' },
    sizeDoc,
    disabledDoc,
  ]),
}

export default doc
