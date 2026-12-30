import { useState } from 'react'
import FormField from '@cloudscape-design/components/form-field'
import TimeInput, { type TimeInputProps } from '@cloudscape-design/components/time-input'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const format = values.format as NonNullable<TimeInputProps['format']>
  return (
    <Field values={values}>
      <TimeInput value={value} onChange={({ detail }) => setValue(detail.value)} format={format} placeholder={format} use24Hour={!values.twelve} disabled={values.disabled as boolean} readOnly={values.readOnly as boolean} />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Horário do backup'),
    choice('format', 'Precisão', 'hh:mm', [
      ['hh', 'Hora'],
      ['hh:mm', 'Minuto'],
      ['hh:mm:ss', 'Segundo'],
    ]),
    bool('twelve', 'Formato de 12 horas', false, { prop: 'use24Hour' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma <b>hora exata</b>, digitada. Os dois-pontos entram sozinhos. Para "daqui a 30 minutos", use Input ou Select.
        </>
      }
      sections={[
        {
          title: 'Formato',
          good: { caption: 'Exemplo no campo e regra abaixo.', node: <FormField label="Horário" constraintText="Use o formato 24 h."><TimeInput value="" format="hh:mm" placeholder="hh:mm" onChange={() => {}} /></FormField> },
          bad: { caption: 'Sem nenhuma pista do formato.', node: <FormField label="Horário"><TimeInput value="" format="hh:mm" onChange={() => {}} /></FormField> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'TimeInput'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: inField(
        v,
        jsx('TimeInput', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          str('format', v.format, 'hh:mm:ss'),
          { key: 'format', text: `placeholder="${v.format}"` },
          on('twelve', v.twelve, 'use24Hour={false}'),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<TimeInputProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Hora digitada.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'A cada digitação.' },
    { name: 'format', type: "'hh' | 'hh:mm' | 'hh:mm:ss'", default: "'hh:mm:ss'", description: 'Precisão.' },
    { name: 'use24Hour', type: 'boolean', default: 'true', description: '24 ou 12 horas.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Formato esperado.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Somente leitura.' },
  ]),
}

export default doc
