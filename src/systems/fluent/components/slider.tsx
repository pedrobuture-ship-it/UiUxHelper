import { Field, Slider, type SliderProps } from '@fluentui/react-components'
import { bool, choice, range } from '../../controls'
import { example, flag, jsx, num, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values): SliderProps => ({
  defaultValue: Number(v.value),
  step: Number(v.step),
  size: v.size as SliderProps['size'],
  vertical: v.vertical as boolean,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    range('value', 'Valor inicial', 40, [0, 100, 5], { prop: 'defaultValue' }),
    choice('step', 'Passo', '1', [['1', '1', 'Contínuo.'], ['10', '10', 'Encaixa de 10 em 10.'], ['25', '25', 'Poucos valores possíveis.']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('vertical', 'Vertical'),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="Volume (0 a 100)">
      <Slider key={`${values.value}-${values.step}`} {...toProps(values)} style={values.vertical ? { height: 160 } : undefined} />
    </Field>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Para um valor <b>aproximado</b> dentro de um intervalo, como volume. Para um número exato, <b>Input</b> ou{' '}
          <b>Spin button</b>.
        </>
      }
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Brilho não pede valor exato.', node: <Field label="Brilho (mínimo a máximo)"><Slider defaultValue={60} /></Field> },
          bad: { caption: 'Acertar um preço arrastando é sofrido.', node: <Field label="Preço: R$ 0 a R$ 100.000"><Slider max={100000} defaultValue={3500} /></Field> },
        },
      ]}
      tips={['Sempre com rótulo, mesmo que escondido.', 'Diga o que significam o mínimo e o máximo.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Slider'],
      body: jsx(
        'Field',
        [{ text: 'label="Volume (0 a 100)"' }],
        jsx('Slider', [
          num('value', v.value, 0, 'defaultValue'),
          num('step', v.step, 1),
          str('size', v.size, 'medium'),
          flag('vertical', v.vertical),
          flag('disabled', v.disabled),
        ]),
      ),
    }),

  props: propTable<SliderProps>()([
    { name: 'value', type: 'number', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'number', default: '0', description: 'Valor inicial.' },
    { name: 'min', type: 'number', default: '0', description: 'Mínimo.' },
    { name: 'max', type: 'number', default: '100', description: 'Máximo.' },
    { name: 'step', type: 'number', default: '1', description: 'Intervalo entre valores.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Na vertical.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
