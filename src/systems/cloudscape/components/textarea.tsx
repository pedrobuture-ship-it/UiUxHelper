import { useState } from 'react'
import FormField from '@cloudscape-design/components/form-field'
import Textarea, { type TextareaProps } from '@cloudscape-design/components/textarea'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, useStateImport, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <Field values={values}>
      <Textarea
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        rows={values.rows as number}
        resize={values.resize as TextareaProps['resize']}
        placeholder={opt(values.placeholder)}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
      />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Descrição da fila'),
    range('rows', 'Linhas visíveis', 3, [2, 8, 1]),
    choice('resize', 'Redimensionar', 'both', [
      ['none', 'Não'],
      ['vertical', 'Altura'],
      ['horizontal', 'Largura'],
      ['both', 'Os dois'],
    ]),
    txt('placeholder', 'Exemplo dentro do campo', 'Para que serve esta fila'),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Texto <b>livre e longo</b>, em várias linhas, com altura suficiente para evitar rolagem.
        </>
      }
      sections={[
        {
          title: 'Limite de caracteres',
          good: { caption: 'O limite aparece antes de a pessoa escrever.', node: <FormField label="Descrição" constraintText="Até 500 caracteres."><Textarea value="" rows={3} onChange={() => {}} /></FormField> },
          bad: { caption: 'O limite só aparece como erro.', node: <FormField label="Descrição" errorText="Texto longo demais."><Textarea value="Lorem ipsum…" rows={3} onChange={() => {}} /></FormField> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Textarea'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: inField(
        v,
        jsx('Textarea', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          num('rows', v.rows, 3),
          str('resize', v.resize, 'both'),
          str('placeholder', v.placeholder, ''),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<TextareaProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Texto atual.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Cada tecla.' },
    { name: 'rows', type: 'number', default: '3', description: 'Altura em linhas.' },
    { name: 'resize', type: "'none' | 'both' | 'horizontal' | 'vertical'", default: "'both'", description: 'Como a pessoa redimensiona.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Exemplo enquanto vazio.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Marca de erro.' },
  ]),
}

export default doc
