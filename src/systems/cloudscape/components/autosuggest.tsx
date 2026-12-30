import { useState } from 'react'
import Autosuggest, { type AutosuggestProps } from '@cloudscape-design/components/autosuggest'
import FormField from '@cloudscape-design/components/form-field'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, on, useStateImport, opt } from '../kit'

const flat = [
  { value: 'pedidos', description: 'Fila principal' },
  { value: 'pedidos-urgentes', description: 'Prioridade alta' },
  { value: 'pagamentos', description: 'Cobranças' },
  { value: 'relatorios', description: 'Envio noturno' },
]
const grouped = [
  { label: 'Vendas', options: flat.slice(0, 3) },
  { label: 'Interno', options: flat.slice(3) },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <Field values={values}>
      <Autosuggest
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        options={values.groups ? grouped : flat}
        placeholder={opt(values.placeholder)}
        enteredTextLabel={(text) => `Usar “${text}”`}
        empty="Nenhuma sugestão"
        statusType={values.loading ? 'loading' : 'finished'}
        hideEnteredTextOption={values.hideEntered as boolean}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
        expandToViewport
      />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Nome da fila'),
    txt('placeholder', 'Exemplo dentro do campo', 'Digite ou escolha'),
    bool('groups', 'Agrupar sugestões', false, { prop: 'options' }),
    bool('hideEntered', 'Sem a linha “Usar…”', false, { prop: 'hideEnteredTextOption' }),
    bool('loading', 'Carregando sugestões', false, { prop: 'statusType' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          <b>Qualquer texto vale</b>; as sugestões só ajudam. Se a pessoa precisa escolher um item da lista, use Select.
        </>
      }
      sections={[
        {
          title: 'Texto livre ou lista fechada',
          good: { caption: 'Sugere nomes, mas aceita um novo.', node: <FormField label="Etiqueta"><Autosuggest value="producao" onChange={() => {}} options={[{ value: 'producao' }]} enteredTextLabel={(t) => `Usar “${t}”`} ariaLabel="Etiqueta" /></FormField> },
          bad: { caption: 'Se só há três respostas válidas, texto livre gera erro.', node: <FormField label="Sim, não ou talvez"><Autosuggest value="smi" onChange={() => {}} options={[{ value: 'sim' }, { value: 'não' }]} enteredTextLabel={(t) => `Usar “${t}”`} ariaLabel="Resposta" /></FormField> },
        },
      ]}
      tips={['Só use descrição quando ela ajudar a decidir.', 'Acima de 16 sugestões, agrupe.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Autosuggest'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: inField(
        v,
        jsx('Autosuggest', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          v.groups
            ? { key: 'groups', text: "options={[{ label: 'Vendas', options: [{ value: 'pedidos' }] }]}" }
            : { key: 'groups', text: "options={[{ value: 'pedidos' }, { value: 'pagamentos' }]}" },
          str('placeholder', v.placeholder, ''),
          { text: 'enteredTextLabel={(text) => `Usar “${text}”`}' },
          { text: 'empty="Nenhuma sugestão"' },
          on('hideEntered', v.hideEntered, 'hideEnteredTextOption'),
          on('loading', v.loading, 'statusType="loading"'),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<AutosuggestProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Texto do campo.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Cada tecla ou sugestão.' },
    { name: 'options', type: 'ReadonlyArray<Option | OptionGroup>', default: '—', description: 'Sugestões.' },
    { name: 'enteredTextLabel', type: '(value) => string', default: '—', description: 'Texto da linha que usa o que foi digitado.' },
    { name: 'empty', type: 'ReactNode', default: '—', description: 'Quando nada combina.' },
    { name: 'filteringType', type: "'auto' | 'manual' | 'none'", default: "'auto'", description: 'Quem filtra.' },
    { name: 'statusType', type: "'pending' | 'loading' | 'finished' | 'error'", default: "'finished'", description: 'Carga das sugestões.' },
    { name: 'onSelect', type: '({ detail }) => void', default: '—', description: 'Sugestão escolhida.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
  ]),
}

export default doc
