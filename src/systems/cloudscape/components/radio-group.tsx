import { useState } from 'react'
import FormField from '@cloudscape-design/components/form-field'
import RadioGroup, { type RadioGroupProps } from '@cloudscape-design/components/radio-group'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, useStateImport } from '../kit'

const options = [
  { value: 'padrao', label: 'Padrão', description: 'Entrega rápida, ordem aproximada.' },
  { value: 'ordenada', label: 'Ordenada', description: 'Ordem de chegada garantida.' },
  { value: 'prioridade', label: 'Com prioridade', description: 'Itens urgentes primeiro.' },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string | null>('padrao')
  return (
    <Field values={values}>
      <RadioGroup
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        direction={values.direction as RadioGroupProps['direction']}
        readOnly={values.readOnly as boolean}
        items={options.map((o) => ({ ...o, description: values.descriptions ? o.description : undefined, disabled: values.disabled as boolean }))}
      />
    </Field>
  )
}

const group = (items: string[]) => <RadioGroup value={items[0]} onChange={() => {}} items={items.map((v) => ({ value: v, label: v }))} />

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Tipo de fila'),
    choice('direction', 'Direção', 'vertical', [
      ['vertical', 'Vertical', 'O padrão; mais fácil de comparar.'],
      ['horizontal', 'Horizontal', 'Para poucas opções curtas.'],
    ]),
    bool('descriptions', 'Descrições', true, { prop: 'items' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma escolha entre <b>duas a sete</b> opções, todas à vista. Com oito ou mais, use Select.
        </>
      }
      sections={[
        {
          title: 'Quantas opções',
          good: { caption: 'Poucas opções visíveis.', node: <FormField label="Tamanho">{group(['Pequeno', 'Médio', 'Grande'])}</FormField> },
          bad: { caption: 'Lista longa ocupa a tela.', node: <FormField label="Mês">{group(['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto'])}</FormField> },
        },
      ]}
      tips={['Se a opção marcada estiver desativada, desative as outras também.', 'Para ligar ou desligar uma coisa só, use Checkbox ou Toggle.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'RadioGroup'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState<string | null>('padrao')"), line('')],
      body: inField(
        v,
        jsx('RadioGroup', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          str('direction', v.direction, 'vertical'),
          flag('readOnly', v.readOnly),
          { key: 'descriptions', text: 'items={[' },
          { key: v.disabled ? 'disabled' : 'descriptions', text: `  { value: 'padrao', label: 'Padrão'${v.descriptions ? ", description: 'Entrega rápida, ordem aproximada.'" : ''}${v.disabled ? ', disabled: true' : ''} },` },
          { key: v.disabled ? 'disabled' : 'descriptions', text: `  { value: 'ordenada', label: 'Ordenada'${v.descriptions ? ", description: 'Ordem de chegada garantida.'" : ''}${v.disabled ? ', disabled: true' : ''} },` },
          { text: ']}' },
        ]),
      ),
    }),
  props: propTable<RadioGroupProps>()([
    { name: 'value', type: 'string | null', default: '—', description: 'Opção escolhida.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Nova escolha.' },
    { name: 'items', type: 'ReadonlyArray<{ value; label; description; disabled }>', default: '—', description: 'As opções.' },
    { name: 'direction', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Arranjo.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Somente leitura.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do grupo sem FormField.' },
  ]),
}

export default doc
