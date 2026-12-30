import { Radio, RadioGroup, type RadioGroupProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

const options = [
  ['retirada', 'Retirar na loja'],
  ['normal', 'Entrega normal'],
  ['expressa', 'Entrega expressa'],
]

const radios = options.map(([value, label]) => (
  <Radio key={value} value={value}>
    {label}
  </Radio>
))

const toProps = (v: Values): Omit<RadioGroupProps, 'children'> => ({
  ...fieldProps(v),
  orientation: v.orientation as RadioGroupProps['orientation'],
  isEmphasized: v.isEmphasized as boolean,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Como quer receber?'),
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    bool('isEmphasized', 'Com ênfase'),
  ],
  Preview: ({ values }) => (
    <RadioGroup key={labelKey(values)} {...toProps(values)} defaultValue="normal">
      {radios}
    </RadioGroup>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          RadioGroup escolhe <b>uma entre poucas opções</b>, todas à vista. Com muitas opções, um <b>Picker</b> ocupa menos.
        </>
      }
      sections={[
        {
          title: 'Uma ou várias',
          good: { caption: 'Opções que se excluem.', node: <RadioGroup label="Plano" defaultValue="mensal"><Radio value="mensal">Mensal</Radio><Radio value="anual">Anual</Radio></RadioGroup> },
          bad: { caption: 'Se dá para querer os dois, são caixas de marcar.', node: <RadioGroup label="Extras"><Radio value="seguro">Seguro</Radio><Radio value="embrulho">Embrulho</Radio></RadioGroup> },
        },
      ]}
      tips={['O grupo sempre tem um rótulo: não conte que as opções se expliquem sozinhas.', 'Com ênfase em formulários; sem ela em painéis de ferramentas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Radio', 'RadioGroup'],
      body: jsx(
        'RadioGroup',
        [...fieldLines(v), line('defaultValue="normal"'), str('orientation', v.orientation, 'vertical'), flag('isEmphasized', v.isEmphasized)],
        options.map(([value, label]) => line(`<Radio value="${value}">${label}</Radio>`)),
      ),
    }),
  props: propTable<RadioGroupProps>()([
    ...fieldDocs,
    { name: 'value', type: 'string', default: '—', description: 'Escolhida, quando controlado.' },
    { name: 'defaultValue', type: 'string', default: '—', description: 'Escolhida no começo.' },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção das opções.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Cor de destaque.' },
  ]),
}

export default doc
