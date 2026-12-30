import { useState } from 'react'
import Input, { type InputProps } from '@cloudscape-design/components/input'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import FormField from '@cloudscape-design/components/form-field'
import { Field } from '../demo'
import { example, fieldControls, inField, useStateImport, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <Field values={values}>
      <Input
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        type={values.type as InputProps['type']}
        placeholder={opt(values.placeholder)}
        clearAriaLabel="Limpar"
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
        warning={values.warning as boolean}
      />
    </Field>
  )
}

const sample = (label: string, placeholder: string) => (
  <FormField label={label}>
    <Input value="" placeholder={placeholder} onChange={() => {}} />
  </FormField>
)

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Domínio', 'Endereço em que o site vai responder.'),
    choice('type', 'Tipo', 'text', [
      ['text', 'Texto'],
      ['search', 'Busca', 'Ícone de lupa e botão de limpar.'],
      ['number', 'Número'],
      ['password', 'Senha'],
      ['email', 'E-mail'],
    ]),
    txt('placeholder', 'Exemplo dentro do campo', 'exemplo.com', { prop: 'placeholder' }),
    bool('readOnly', 'Somente leitura'),
    bool('warning', 'Em alerta'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Texto de <b>uma linha</b>. Para textos longos, use Textarea; para escolher numa lista, Select ou Autosuggest.
        </>
      }
      sections={[
        {
          title: 'Rótulo e exemplo',
          good: { caption: 'O rótulo nomeia; o exemplo mostra o formato.', node: sample('Domínio', 'exemplo.com') },
          bad: { caption: 'O exemplo some ao digitar, e não sobra rótulo.', node: <Input value="" placeholder="Domínio" ariaLabel="Domínio" onChange={() => {}} /> },
        },
      ]}
      tips={['O campo não precisa mostrar um texto colado inteiro, só o bastante para conferir.', 'Deixe folga para traduções mais longas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Input'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: inField(
        v,
        jsx('Input', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          str('type', v.type, 'text'),
          str('placeholder', v.placeholder, ''),
          v.type === 'search' && { key: 'type', text: 'clearAriaLabel="Limpar"' },
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
          flag('warning', v.warning),
        ]),
      ),
    }),
  props: propTable<InputProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Valor atual (controlado).' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Cada tecla.' },
    { name: 'type', type: "'text' | 'password' | 'email' | 'number' | 'search' | 'url'", default: "'text'", description: 'Tipo do campo.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Exemplo enquanto vazio.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Mostra o valor sem permitir edição.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Marca de erro (o FormField já passa).' },
    { name: 'warning', type: 'boolean', default: 'false', description: 'Marca de alerta.' },
    { name: 'inputMode', type: 'string', default: '—', description: 'Teclado sugerido no celular.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome quando não há FormField.' },
  ]),
}

export default doc
