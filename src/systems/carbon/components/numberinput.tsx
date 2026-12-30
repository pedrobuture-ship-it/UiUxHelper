import { NumberInput, type NumberInputProps } from '@carbon/react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Quantidade'),
    range('step', 'Passo', 1, [1, 10, 1]),
    range('max', 'Máximo', 20, [5, 100, 5]),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('hideSteppers', 'Sem botões − e +'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 220 }}>
      <NumberInput id="carbon-number" label={String(values.label)} min={0} max={Number(values.max)} step={Number(values.step)} defaultValue={1} size={values.size as NumberInputProps['size']} hideSteppers={values.hideSteppers as boolean} disabled={values.disabled as boolean} invalidText={`Use um número de 0 a ${values.max}`} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Número que se ajusta em passos. Para identificadores (CEP, cartão, telefone), use TextInput."
      sections={[
        {
          title: 'Tipo de dado',
          good: { caption: 'Quantidade: somar 1 faz sentido.', node: <NumberInput id="n1" label="Licenças" defaultValue={3} min={1} /> },
          bad: { caption: 'Somar 1 a um CEP não faz sentido.', node: <NumberInput id="n2" label="CEP" defaultValue={1310100} /> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['NumberInput'], body: jsx('NumberInput', [{ text: 'id="quantidade"' }, str('label', v.label), { text: 'min={0}' }, num('max', v.max), num('step', v.step, 1), str('size', v.size, 'md'), flag('hideSteppers', v.hideSteppers), flag('disabled', v.disabled)]) }),
  props: propTable<NumberInputProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'min', type: 'number', default: '—', description: 'Menor valor.' },
    { name: 'max', type: 'number', default: '—', description: 'Maior valor.' },
    { name: 'step', type: 'number', default: '1', description: 'Quanto cada botão soma.' },
    { name: 'hideSteppers', type: 'boolean', default: 'false', description: 'Só o campo.' },
    { name: 'onChange', type: '(event, { value }) => void', default: '—', description: 'A cada mudança.' },
  ]),
}
export default doc
