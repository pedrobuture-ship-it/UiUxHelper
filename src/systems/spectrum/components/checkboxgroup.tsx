import { Checkbox, CheckboxGroup, type CheckboxGroupProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

const options = [
  ['email', 'E-mail'],
  ['sms', 'SMS'],
  ['app', 'Notificação no celular'],
]

const boxes = options.map(([value, label]) => (
  <Checkbox key={value} value={value}>
    {label}
  </Checkbox>
))

const toProps = (v: Values): Omit<CheckboxGroupProps, 'children'> => ({
  ...fieldProps(v),
  orientation: v.orientation as CheckboxGroupProps['orientation'],
  isEmphasized: v.isEmphasized as boolean,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Como prefere ser avisado?', 'Escolha quantas quiser.'),
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    bool('isEmphasized', 'Com ênfase'),
  ],
  Preview: ({ values }) => (
    <CheckboxGroup key={labelKey(values)} {...toProps(values)} defaultValue={['email']}>
      {boxes}
    </CheckboxGroup>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          CheckboxGroup junta caixas que respondem a <b>uma mesma pergunta</b>, com várias respostas possíveis.
        </>
      }
      sections={[
        {
          title: 'Rótulo do grupo',
          good: { caption: 'O rótulo diz o que a lista representa e é lido antes de cada opção.', node: <CheckboxGroup label="Dias disponíveis">{boxes}</CheckboxGroup> },
          bad: {
            caption: 'Caixas soltas, sem pergunta.',
            node: (
              <>
                <Checkbox>E-mail</Checkbox>
                <Checkbox>SMS</Checkbox>
              </>
            ),
          },
        },
      ]}
      tips={['Se só uma resposta vale, use RadioGroup.', 'O erro e a obrigatoriedade valem para o grupo inteiro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Checkbox', 'CheckboxGroup'],
      body: jsx(
        'CheckboxGroup',
        [...fieldLines(v), line("defaultValue={['email']}"), str('orientation', v.orientation, 'vertical'), flag('isEmphasized', v.isEmphasized)],
        options.map(([value, label]) => line(`<Checkbox value="${value}">${label}</Checkbox>`)),
      ),
    }),
  props: propTable<CheckboxGroupProps>()([
    ...fieldDocs,
    { name: 'value', type: 'string[]', default: '—', description: 'Marcadas, quando controlado.' },
    { name: 'defaultValue', type: 'string[]', default: '—', description: 'Marcadas no começo.' },
    { name: 'onChange', type: '(value: string[]) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção das caixas.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Cor de destaque.' },
  ]),
}

export default doc
