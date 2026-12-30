import { RadioButton, RadioButtonGroup, type RadioButtonGroupProps } from '@carbon/react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('legendText', 'Legenda', 'Plano'),
    choice('orientation', 'Orientação', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    choice('labelPosition', 'Texto', 'right', [['right', 'À direita'], ['left', 'À esquerda']]),
    bool('invalid', 'Erro'),
    bool('disabled', 'Desativado'),
    bool('readOnly', 'Só leitura'),
  ],
  Preview: ({ values }) => (
    <RadioButtonGroup name="plano" legendText={String(values.legendText)} defaultSelected="pro" orientation={values.orientation as 'vertical'} labelPosition={values.labelPosition as 'left'} invalid={values.invalid as boolean} invalidText="Escolha um plano" disabled={values.disabled as boolean} readOnly={values.readOnly as boolean}>
      <RadioButton id="rb-free" value="free" labelText="Grátis" />
      <RadioButton id="rb-pro" value="pro" labelText="Pro" />
      <RadioButton id="rb-ent" value="ent" labelText="Empresa" />
    </RadioButtonGroup>
  ),
  Usage: () => (
    <Usage
      intro="Uma escolha entre poucas opções, todas à vista."
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucas opções, com um padrão marcado.', node: <RadioButtonGroup name="u1" legendText="Envio" defaultSelected="n"><RadioButton value="n" labelText="Normal" /><RadioButton value="e" labelText="Expresso" /></RadioButtonGroup> },
          bad: { caption: 'Muitas opções pedem Dropdown ou ComboBox.', node: <RadioButtonGroup name="u2" legendText="Estado" orientation="vertical">{['AC', 'AL', 'AP', 'AM', 'BA', 'CE'].map((s) => <RadioButton key={s} value={s} labelText={s} />)}</RadioButtonGroup> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['RadioButton', 'RadioButtonGroup'],
      body: jsx('RadioButtonGroup', [{ text: 'name="plano"' }, str('legendText', v.legendText), { text: 'defaultSelected="pro"' }, str('orientation', v.orientation, 'horizontal'), str('labelPosition', v.labelPosition, 'right'), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Escolha um plano"' } : false, v.disabled ? { key: 'disabled', text: 'disabled' } : false, v.readOnly ? { key: 'readOnly', text: 'readOnly' } : false], [line('<RadioButton value="free" labelText="Grátis" />'), line('<RadioButton value="pro" labelText="Pro" />')]),
    }),
  props: propTable<RadioButtonGroupProps>()([
    { name: 'name', type: 'string', default: 'obrigatório', description: 'Nome do grupo.' },
    { name: 'legendText', type: 'ReactNode', default: '—', description: 'Pergunta do grupo.' },
    { name: 'defaultSelected', type: 'string | number', default: '—', description: 'Marcada no início.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Disposição.' },
    { name: 'labelPosition', type: "'left' | 'right'", default: "'right'", description: 'Lado do texto.' },
    { name: 'onChange', type: '(value, name, event) => void', default: '—', description: 'Ao escolher.' },
  ]),
}
export default doc
