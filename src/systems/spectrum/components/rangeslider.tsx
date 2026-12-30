import { RangeSlider, type RangeSliderProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, labelKey, sizes, type Size } from '../kit'

const currency = { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 } as const

const toProps = (v: Values): RangeSliderProps => ({
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Controle sem rótulo visível',
  size: v.size as Size,
  trackStyle: v.trackStyle as RangeSliderProps['trackStyle'],
  thumbStyle: v.thumbStyle as RangeSliderProps['thumbStyle'],
  isEmphasized: v.isEmphasized as boolean,
  isDisabled: v.isDisabled as boolean,
  formatOptions: v.currency ? currency : undefined,
  maxValue: 1000,
  step: 10,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Faixa de preço'),
    bool('currency', 'Em reais', true, { prop: 'formatOptions' }),
    choice('trackStyle', 'Trilho', 'thin', [['thin', 'Fino'], ['thick', 'Grosso']]),
    choice('thumbStyle', 'Puxador', 'default', [['default', 'Normal'], ['precise', 'De precisão']]),
    bool('isEmphasized', 'Com ênfase'),
    sizes(),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <RangeSlider key={labelKey(values)} {...toProps(values)} defaultValue={{ start: 200, end: 600 }} UNSAFE_style={{ width: '100%' }} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          RangeSlider escolhe um <b>intervalo</b> numa faixa fixa, com dois puxadores: preço entre um mínimo e um máximo.
        </>
      }
      sections={[
        {
          title: 'Um valor ou dois',
          good: { caption: 'Mínimo e máximo no mesmo controle.', node: <RangeSlider label="Idade" defaultValue={{ start: 18, end: 40 }} /> },
          bad: { caption: 'Para um único valor, use Slider.', node: <RangeSlider label="Volume" defaultValue={{ start: 0, end: 40 }} /> },
        },
      ]}
      tips={['Cada puxador é alcançado pelo teclado.', 'Os limites devem ser fixos enquanto a pessoa usa.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['RangeSlider'],
      body: jsx('RangeSlider', [
        v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Controle sem rótulo visível"' },
        line('defaultValue={{ start: 200, end: 600 }}'),
        line('maxValue={1000}'),
        line('step={10}'),
        raw('currency', v.currency, "formatOptions={{ style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }}"),
        str('trackStyle', v.trackStyle, 'thin'),
        str('thumbStyle', v.thumbStyle, 'default'),
        flag('isEmphasized', v.isEmphasized),
        str('size', v.size, 'M'),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<RangeSliderProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'value', type: '{ start: number; end: number }', default: '—', description: 'Intervalo, quando controlado.' },
    { name: 'defaultValue', type: '{ start: number; end: number }', default: '—', description: 'Intervalo inicial.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado enquanto se arrasta.' },
    { name: 'minValue', type: 'number', default: '0', description: 'Começo da faixa.' },
    { name: 'maxValue', type: 'number', default: '100', description: 'Fim da faixa.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo.' },
    { name: 'startName', type: 'string', default: '—', description: 'Nome do valor inicial no formulário.' },
    { name: 'endName', type: 'string', default: '—', description: 'Nome do valor final no formulário.' },
    { name: 'trackStyle', type: "'thin' | 'thick'", default: "'thin'", description: 'Espessura do trilho.' },
    { name: 'thumbStyle', type: "'default' | 'precise'", default: "'default'", description: 'Forma do puxador.' },
  ]),
}

export default doc
