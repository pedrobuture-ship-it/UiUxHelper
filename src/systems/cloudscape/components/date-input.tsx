import { useState } from 'react'
import DateInput, { type DateInputProps } from '@cloudscape-design/components/date-input'
import FormField from '@cloudscape-design/components/form-field'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <Field values={values}>
      <DateInput
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        granularity={values.granularity as DateInputProps['granularity']}
        inputFormat={values.inputFormat as DateInputProps['inputFormat']}
        placeholder={values.granularity === 'month' ? 'AAAA/MM' : 'AAAA/MM/DD'}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
      />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Data de início', 'Quando a regra passa a valer.'),
    choice('granularity', 'Precisão', 'day', [
      ['day', 'Dia'],
      ['month', 'Mês'],
    ]),
    choice('inputFormat', 'Formato digitado', 'slashed', [
      ['slashed', 'Com barras', 'AAAA/MM/DD.'],
      ['iso', 'ISO', 'AAAA-MM-DD.'],
    ]),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Data <b>digitada</b>, sem calendário. Prefira o Date picker; use este só quando o calendário não couber.
        </>
      }
      sections={[
        {
          title: 'Formato à vista',
          good: { caption: 'O formato aparece no campo e na regra.', node: <FormField label="Validade" constraintText="Use AAAA/MM/DD."><DateInput value="" placeholder="AAAA/MM/DD" onChange={() => {}} /></FormField> },
          bad: { caption: 'A pessoa precisa adivinhar a ordem.', node: <FormField label="Validade"><DateInput value="" onChange={() => {}} /></FormField> },
        },
      ]}
      tips={['Para períodos relativos, como "daqui a 3 dias", este campo não serve.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DateInput', 'FormField'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: inField(
        v,
        jsx('DateInput', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          str('granularity', v.granularity, 'day'),
          str('inputFormat', v.inputFormat),
          { key: 'granularity', text: `placeholder="${v.granularity === 'month' ? 'AAAA/MM' : 'AAAA/MM/DD'}"` },
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<DateInputProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Data no formato ISO.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'A cada digitação.' },
    { name: 'granularity', type: "'day' | 'month'", default: "'day'", description: 'Data completa ou mês.' },
    { name: 'inputFormat', type: "'iso' | 'slashed'", default: '—', description: 'Separador ao digitar.' },
    { name: 'format', type: "'iso' | 'slashed' | 'long-localized'", default: '—', description: 'Como o valor aparece fora de foco.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Formato esperado.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Somente leitura.' },
  ]),
}

export default doc
