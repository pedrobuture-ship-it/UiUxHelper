import { Slider, type SliderProps } from '@carbon/react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('labelText', 'Rótulo', 'Volume'),
    range('step', 'Passo', 1, [1, 20, 1]),
    bool('two', 'Intervalo (duas alças)', false, { prop: false }),
    bool('hideTextInput', 'Sem campo numérico'),
    bool('readOnly', 'Só leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 380, maxWidth: '100%' }}>
      <Slider key={String(values.two)} id="carbon-slider" labelText={String(values.labelText)} min={0} max={100} step={Number(values.step)} value={values.two ? 20 : 40} unstable_valueUpper={values.two ? 70 : undefined} ariaLabelInput="Valor" hideTextInput={values.hideTextInput as boolean} readOnly={values.readOnly as boolean} disabled={values.disabled as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Escolha de um valor numa faixa, quando o valor aproximado basta."
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Com campo ao lado para o número exato.', node: <Slider labelText="Desconto (%)" min={0} max={50} value={10} /> },
          bad: { caption: 'Faixa enorme: impossível acertar um valor.', node: <Slider labelText="Salário" min={0} max={100000} value={3250} hideTextInput /> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['Slider'], body: jsx('Slider', [str('labelText', v.labelText), { text: 'min={0}' }, { text: 'max={100}' }, { text: v.two ? 'value={20}' : 'value={40}' }, v.two ? { key: 'two', text: 'unstable_valueUpper={70}' } : false, num('step', v.step, 1), flag('hideTextInput', v.hideTextInput), flag('readOnly', v.readOnly), flag('disabled', v.disabled)]) }),
  props: propTable<SliderProps>()([
    { name: 'min', type: 'number', default: 'obrigatório', description: 'Início.' },
    { name: 'max', type: 'number', default: 'obrigatório', description: 'Fim.' },
    { name: 'value', type: 'number', default: 'obrigatório', description: 'Valor (ou a alça de baixo).' },
    { name: 'unstable_valueUpper', type: 'number', default: '—', description: 'Segunda alça, para intervalo.' },
    { name: 'step', type: 'number', default: '1', description: 'Incremento.' },
    { name: 'onChange', type: '({ value }) => void', default: '—', description: 'Ao mover.' },
    { name: 'hideTextInput', type: 'boolean', default: 'false', description: 'Só o trilho.' },
  ]),
}
export default doc
