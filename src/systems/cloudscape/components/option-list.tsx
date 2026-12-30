import Icon from '@cloudscape-design/components/icon'
import OptionList, { type OptionListProps } from '@cloudscape-design/components/option-list'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function options(v: Values): OptionListProps.Options {
  const item = (value: string, label: string, description: string): OptionListProps.Option => ({
    value,
    label,
    description: v.description ? description : undefined,
    icon: v.icon ? <Icon name="location-pin" /> : undefined,
  })
  const south = [item('sul-1', 'Sul 1', 'Menor atraso no Brasil'), item('sul-2', 'Sul 2', 'Reserva')]
  const other = [item('leste-1', 'Leste 1', 'Mais serviços'), { ...item('europa-1', 'Europa 1', 'Dados na Europa'), disabled: v.disabled as boolean, disabledReason: v.disabled ? 'Sem permissão.' : undefined }]
  return v.groups
    ? [
        { value: 'sul', label: 'Sul', options: south },
        { value: 'outras', label: 'Outras', options: other },
      ]
    : [...south, ...other]
}

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<ReadonlyArray<OptionListProps.Option>>([{ value: 'sul-1' }])
  const single = values.selectionType === 'single'
  return (
    <div className="cs-field">
      <OptionList
        ariaLabel="Regiões"
        selectionType={values.selectionType as OptionListProps['selectionType']}
        options={options(values)}
        selectedOptions={single ? selected.slice(0, 1) : selected}
        onChange={({ detail }) => setSelected(detail.selectedOptions)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('selectionType', 'Seleção', 'single', [
      ['single', 'Uma', 'Uma opção.'],
      ['multi', 'Várias', 'Várias opções.'],
    ]),
    bool('description', 'Descrição', true, { prop: 'options' }),
    bool('icon', 'Ícone', false, { prop: 'options' }),
    bool('groups', 'Em grupos', false, { prop: 'options' }),
    bool('disabled', 'Uma opção desativada', false, { prop: 'options' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Lista para <b>escolher</b> uma ou várias opções fora de um formulário. Dentro de formulários, use Radio group ou
          Checkbox.
        </>
      }
      sections={[
        {
          title: 'Grupos',
          good: { caption: 'Grupos ajudam a achar a opção.', node: <Demo values={{ selectionType: 'single', groups: true }} /> },
          bad: { caption: 'Ícones iguais em todas as linhas só enfeitam.', node: <Demo values={{ selectionType: 'single', icon: true }} /> },
        },
      ]}
      tips={['Use quando escolher é o objetivo; se a seleção é secundária, mostre o conteúdo numa coleção.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['OptionList'],
      extraImports: [useStateImport],
      setup: ["const [selected, setSelected] = useState<ReadonlyArray<{ value: string }>>([{ value: 'sul' }])"],
      body: [
        '<OptionList',
        '  ariaLabel="Regiões"',
        line(`  selectionType="${v.selectionType}"`, 'selectionType'),
        '  selectedOptions={selected}',
        '  onChange={({ detail }) => setSelected(detail.selectedOptions)}',
        '  options={[',
        on('groups', v.groups, "    { value: 'br', label: 'Brasil', options: ["),
        line(`    { value: 'sul', label: 'Sul'${v.description ? ", description: 'Menor atraso'" : ''} },`, v.description ? 'description' : undefined),
        line(`    { value: 'leste', label: 'Leste'${v.disabled ? ", disabled: true, disabledReason: 'Sem permissão.'" : ''} },`, v.disabled ? 'disabled' : undefined),
        on('groups', v.groups, '    ] },'),
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<OptionListProps>()([
    { name: 'options', type: 'ReadonlyArray<{ value; label; description; icon; tags; disabled; disabledReason; options }>', default: '—', description: 'Opções ou grupos.' },
    { name: 'selectionType', type: "'single' | 'multi'", default: '—', description: 'Uma ou várias.' },
    { name: 'selectedOptions', type: 'ReadonlyArray<Option>', default: '—', description: 'Escolhidas.' },
    { name: 'onChange', type: '({ detail: { selectedOptions } }) => void', default: '—', description: 'Mudança.' },
    { name: 'renderOption', type: '(props) => ReactNode', default: '—', description: 'Desenho próprio de cada opção.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome da lista.' },
  ]),
}

export default doc
