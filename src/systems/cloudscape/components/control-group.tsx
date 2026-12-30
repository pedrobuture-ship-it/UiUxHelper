import { useState } from 'react'
import ControlGroup, { type ControlGroupProps } from '@cloudscape-design/components/control-group'
import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import Select, { type SelectProps } from '@cloudscape-design/components/select'
import { line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport, opt } from '../kit'

const operators = [
  { value: '>', label: 'maior que' },
  { value: '<', label: 'menor que' },
  { value: '=', label: 'igual a' },
]

function Demo({ values }: { values: Values }) {
  const [operator, setOperator] = useState<SelectProps.Option>(operators[0])
  const [value, setValue] = useState('80')
  return (
    <div className="cs-field">
      <FormField label={String(values.label)} errorText={opt(values.errorText)}>
        <ControlGroup
          direction={values.direction as ControlGroupProps['direction']}
          actionButton={values.action ? { iconName: 'remove', ariaLabel: 'Remover condição' } : undefined}
        >
          <Select selectedOption={operator} options={operators} onChange={({ detail }) => setOperator(detail.selectedOption)} ariaLabel="Operador" expandToViewport />
          <Input value={value} onChange={({ detail }) => setValue(detail.value)} ariaLabel="Valor" inputMode="numeric" />
        </ControlGroup>
      </FormField>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo do grupo', 'Uso de CPU'),
    txt('errorText', 'Erro', ''),
    choice('direction', 'Direção', 'auto', [
      ['auto', 'Automática', 'Empilha quando falta largura.'],
      ['horizontal', 'Horizontal'],
      ['vertical', 'Vertical'],
    ]),
    bool('action', 'Botão de ação', true, { prop: 'actionButton' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Junta os controles que formam <b>um único valor</b>, como operador e número de uma condição.
        </>
      }
      sections={[
        {
          title: 'Um rótulo para o conjunto',
          good: { caption: 'O grupo tem nome; cada controle, um ariaLabel.', node: <Demo values={{ label: 'Uso de CPU', direction: 'horizontal' }} /> },
          bad: { caption: 'Campos soltos não mostram que são uma condição.', node: <FormField label="Operador e valor"><Input value="maior que 80" ariaLabel="Condição" onChange={() => {}} /></FormField> },
        },
      ]}
      tips={['Para uma lista editável de atributos, como tags, use Attribute editor.', 'Mensagens de validação vêm do FormField em volta.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ControlGroup', 'FormField', 'Input', 'Select'],
      extraImports: [useStateImport],
      setup: ["const [operator, setOperator] = useState({ value: '>', label: 'maior que' })", "const [value, setValue] = useState('80')", ''],
      body: [
        line('<FormField'),
        line(`  label={${JSON.stringify(v.label)}}`, 'label'),
        on('errorText', v.errorText, `  errorText={${JSON.stringify(v.errorText)}}`),
        line('>'),
        '  <ControlGroup',
        on('direction', v.direction !== 'auto', `    direction="${v.direction}"`),
        on('action', v.action, "    actionButton={{ iconName: 'remove', ariaLabel: 'Remover condição' }}"),
        '  >',
        '    <Select',
        '      ariaLabel="Operador"',
        '      selectedOption={operator}',
        "      options={[{ value: '>', label: 'maior que' }, { value: '<', label: 'menor que' }]}",
        '      onChange={({ detail }) => setOperator(detail.selectedOption as typeof operator)}',
        '    />',
        '    <Input ariaLabel="Valor" value={value} onChange={({ detail }) => setValue(detail.value)} />',
        '  </ControlGroup>',
        '</FormField>',
      ],
    }),
  props: propTable<ControlGroupProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Input, Autosuggest, Select ou Multiselect.' },
    { name: 'direction', type: "'auto' | 'horizontal' | 'vertical'", default: "'auto'", description: 'Arranjo.' },
    { name: 'actionButton', type: '{ iconName; ariaLabel; onClick }', default: '—', description: 'Botão no fim do grupo.' },
    { name: 'inlineLabelText', type: 'string', default: '—', description: 'Rótulo dentro do próprio grupo.' },
  ]),
}

export default doc
