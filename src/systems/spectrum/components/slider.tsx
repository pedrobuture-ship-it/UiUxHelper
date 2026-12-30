import { Slider, SliderInput, type SliderProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, labelKey, sizes, type Size } from '../kit'

const toProps = (v: Values): SliderProps => ({
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Controle sem rótulo visível',
  size: v.size as Size,
  trackStyle: v.trackStyle as SliderProps['trackStyle'],
  thumbStyle: v.thumbStyle as SliderProps['thumbStyle'],
  isEmphasized: v.isEmphasized as boolean,
  isDisabled: v.isDisabled as boolean,
  labelPosition: v.labelPosition as 'top' | 'side',
  formatOptions: v.percent ? { style: 'unit', unit: 'percent' } : undefined,
  fillOffset: v.fromMiddle ? 0 : undefined,
  minValue: v.fromMiddle ? -50 : 0,
  maxValue: v.fromMiddle ? 50 : 100,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Volume'),
    choice('trackStyle', 'Trilho', 'thin', [['thin', 'Fino'], ['thick', 'Grosso']]),
    choice('thumbStyle', 'Puxador', 'default', [['default', 'Normal'], ['precise', 'De precisão']]),
    bool('isEmphasized', 'Com ênfase'),
    bool('percent', 'Mostrar unidade (%)', true, { prop: 'formatOptions' }),
    bool('fromMiddle', 'Preencher a partir do meio', false, { prop: 'fillOffset', hint: 'Para faixas com valores negativos e positivos.' }),
    bool('editable', 'Valor digitável', false, { prop: false, hint: 'Um <SliderInput /> dentro do Slider.' }),
    choice('labelPosition', 'Posição do rótulo', 'top', [['top', 'Acima'], ['side', 'Ao lado']]),
    sizes(),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Slider key={String(values.fromMiddle) + labelKey(values)} {...toProps(values)} defaultValue={values.fromMiddle ? 10 : 40} UNSAFE_style={{ width: '100%' }}>
        {values.editable ? <SliderInput /> : null}
      </Slider>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Slider escolhe um valor <b>numa faixa fixa</b>, quando a posição aproximada basta: volume, brilho, zoom.
        </>
      }
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Ajuste aproximado, com o efeito à vista.', node: <Slider label="Brilho" defaultValue={60} formatOptions={{ style: 'unit', unit: 'percent' }} /> },
          bad: { caption: 'Um valor exato numa faixa enorme é difícil de acertar: use NumberField.', node: <Slider label="Salário" maxValue={50000} defaultValue={3275} /> },
        },
      ]}
      tips={['Todo controle deslizante precisa de rótulo.', 'Mostre a unidade quando ela ajuda, e o sinal quando a faixa vai do negativo ao positivo.', 'Faixas em que o limite muda enquanto se usa pedem outro componente.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Slider', ...(v.editable ? ['SliderInput'] : [])],
      body: jsx(
        'Slider',
        [
          v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Controle sem rótulo visível"' },
          line(`defaultValue={${v.fromMiddle ? 10 : 40}}`, 'fromMiddle'),
          raw('fromMiddle', v.fromMiddle, 'minValue={-50}'),
          raw('fromMiddle', v.fromMiddle, 'maxValue={50}'),
          raw('fromMiddle', v.fromMiddle, 'fillOffset={0}'),
          raw('percent', v.percent, "formatOptions={{ style: 'unit', unit: 'percent' }}"),
          str('trackStyle', v.trackStyle, 'thin'),
          str('thumbStyle', v.thumbStyle, 'default'),
          flag('isEmphasized', v.isEmphasized),
          str('labelPosition', v.labelPosition, 'top'),
          str('size', v.size, 'M'),
          flag('isDisabled', v.isDisabled),
        ],
        v.editable ? [line('<SliderInput />', 'editable')] : undefined,
      ),
    }),
  props: propTable<SliderProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'value', type: 'number', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'number', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(value: number) => void', default: '—', description: 'Chamado enquanto se arrasta.' },
    { name: 'onChangeEnd', type: '(value: number) => void', default: '—', description: 'Chamado ao soltar.' },
    { name: 'minValue', type: 'number', default: '0', description: 'Começo da faixa.' },
    { name: 'maxValue', type: 'number', default: '100', description: 'Fim da faixa.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo.' },
    { name: 'formatOptions', type: 'Intl.NumberFormatOptions', default: '—', description: 'Como o valor é escrito.' },
    { name: 'fillOffset', type: 'number', default: '—', description: 'Ponto de onde o preenchimento começa.' },
    { name: 'trackStyle', type: "'thin' | 'thick'", default: "'thin'", description: 'Espessura do trilho.' },
    { name: 'thumbStyle', type: "'default' | 'precise'", default: "'default'", description: 'Forma do puxador.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Cor de destaque.' },
    { name: 'children', type: '<SliderInput />', default: '—', description: 'Campo para digitar o valor.' },
  ]),
}

export default doc
