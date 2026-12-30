import { useState } from 'react'
import FormField from '@cloudscape-design/components/form-field'
import Select, { type SelectProps } from '@cloudscape-design/components/select'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, on, useStateImport, opt } from '../kit'

const flat = [
  { value: 'sul', label: 'Sul', description: 'Menor latência no Brasil.' },
  { value: 'leste', label: 'Leste', description: 'Mais serviços disponíveis.' },
  { value: 'europa', label: 'Europa', description: 'Dados dentro da União Europeia.' },
]
const grouped = [
  { label: 'Américas', options: flat.slice(0, 2) },
  { label: 'Europa', options: flat.slice(2) },
]

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<SelectProps.Option | null>(null)
  return (
    <Field values={values}>
      <Select
        selectedOption={selected}
        onChange={({ detail }) => setSelected(detail.selectedOption)}
        options={values.groups ? grouped : flat}
        placeholder={opt(values.placeholder)}
        filteringType={values.filtering ? 'auto' : 'none'}
        filteringPlaceholder="Buscar região"
        triggerVariant={values.triggerVariant as SelectProps['triggerVariant']}
        statusType={values.loading ? 'loading' : 'finished'}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
        expandToViewport
      />
    </Field>
  )
}

const select = (options: string[], selected?: string) => (
  <Select selectedOption={selected ? { value: selected, label: selected } : null} options={options.map((o) => ({ value: o, label: o }))} onChange={() => {}} placeholder="Escolha o tamanho" expandToViewport />
)

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Região'),
    txt('placeholder', 'Texto sem escolha', 'Escolha uma região'),
    bool('groups', 'Agrupar opções', false, { prop: 'options' }),
    bool('filtering', 'Busca na lista', false, { prop: 'filteringType' }),
    choice('triggerVariant', 'Campo fechado mostra', 'label', [
      ['label', 'Só o nome'],
      ['option', 'A opção completa', 'Com a descrição junto.'],
    ]),
    bool('loading', 'Carregando opções', false, { prop: 'statusType' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Escolha de <b>um item</b> numa lista fechada, a partir de oito opções. Para menos, Radio group mostra tudo.
        </>
      }
      sections={[
        {
          title: 'Valor inicial',
          good: { caption: 'Quando há um bom padrão, já venha escolhido.', node: <FormField label="Tamanho">{select(['Pequeno', 'Médio', 'Grande'], 'Médio')}</FormField> },
          bad: { caption: 'Obrigar a abrir a lista para o caso comum.', node: <FormField label="Tamanho">{select(['Pequeno', 'Médio', 'Grande'])}</FormField> },
        },
      ]}
      tips={['De 8 a 15 itens, ordene em ordem alfabética; passando de 16, agrupe.', 'Com 50 opções ou mais, filtre no servidor (filteringType="manual" e onLoadItems).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Select'],
      extraImports: [useStateImport, "import type { SelectProps } from '@cloudscape-design/components/select'"],
      setup: [line('const [selected, setSelected] = useState<SelectProps.Option | null>(null)'), line('')],
      body: inField(
        v,
        jsx('Select', [
          { text: 'selectedOption={selected}' },
          { text: 'onChange={({ detail }) => setSelected(detail.selectedOption)}' },
          v.groups
            ? { key: 'groups', text: "options={[{ label: 'Américas', options: [{ value: 'sul', label: 'Sul' }] }]}" }
            : { key: 'groups', text: "options={[{ value: 'sul', label: 'Sul' }, { value: 'leste', label: 'Leste' }]}" },
          str('placeholder', v.placeholder, ''),
          on('filtering', v.filtering, 'filteringType="auto"'),
          str('triggerVariant', v.triggerVariant, 'label'),
          on('loading', v.loading, 'statusType="loading"'),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<SelectProps>()([
    { name: 'selectedOption', type: 'Option | null', default: '—', description: 'Item escolhido.' },
    { name: 'onChange', type: '({ detail: { selectedOption } }) => void', default: '—', description: 'Nova escolha.' },
    { name: 'options', type: 'ReadonlyArray<Option | OptionGroup>', default: '[]', description: 'Opções, soltas ou agrupadas.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto sem escolha.' },
    { name: 'filteringType', type: "'none' | 'auto' | 'manual'", default: "'none'", description: 'Busca na lista.' },
    { name: 'triggerVariant', type: "'label' | 'option'", default: "'label'", description: 'O que o campo fechado mostra.' },
    { name: 'statusType', type: "'pending' | 'loading' | 'finished' | 'error'", default: "'finished'", description: 'Carga das opções.' },
    { name: 'onLoadItems', type: '({ detail }) => void', default: '—', description: 'Pede opções ao servidor.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
    { name: 'expandToViewport', type: 'boolean', default: 'false', description: 'A lista pode passar do contêiner.' },
  ]),
}

export default doc
