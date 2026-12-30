import { useState } from 'react'
import { useCollection } from '@cloudscape-design/collection-hooks'
import Select, { type SelectProps } from '@cloudscape-design/components/select'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Table from '@cloudscape-design/components/table'
import TextFilter from '@cloudscape-design/components/text-filter'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { instances, type Instance } from '../data'
import { example, on, useStateImport } from '../kit'

const any: SelectProps.Option = { value: '', label: 'Qualquer estado' }
const states = [any, ...['ligada', 'parada', 'erro'].map((v) => ({ value: v, label: v }))]

function Demo({ values }: { values: Values }) {
  const [state, setState] = useState<SelectProps.Option>(any)
  const { items, filterProps, filteredItemsCount } = useCollection(instances, {
    filtering: {
      filteringFunction: (item, text) => (!state.value || item.state === state.value) && item.name.includes(text.toLowerCase()),
    },
  })
  return (
    <div className="cs-wide">
      <SpaceBetween size="s">
        <SpaceBetween direction="horizontal" size="xs">
          {values.text ? <TextFilter {...filterProps} filteringPlaceholder="Buscar por nome" filteringAriaLabel="Buscar por nome" /> : <span />}
          <Select
            selectedOption={state}
            options={states}
            onChange={({ detail }) => setState(detail.selectedOption)}
            ariaLabel="Estado"
            inlineLabelText={values.inline ? 'Estado' : undefined}
            expandToViewport
          />
        </SpaceBetween>
        {values.count ? <span>{filteredItemsCount} resultado(s)</span> : null}
        <Table
          items={items}
          variant="embedded"
          empty="Nada encontrado."
          columnDefinitions={[
            { id: 'name', header: 'Nome', cell: (i: Instance) => i.name },
            { id: 'state', header: 'Estado', cell: (i: Instance) => i.state },
          ]}
        />
      </SpaceBetween>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('text', 'Busca por texto junto', true, { prop: false }),
    bool('inline', 'Rótulo dentro do campo', false, { prop: 'inlineLabelText' }),
    bool('count', 'Contagem de resultados', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um Select que filtra a coleção por <b>uma propriedade</b> com valores conhecidos. Use no máximo dois; juntos, eles
          se somam (E). Para mais propriedades, use Property filter.
        </>
      }
      sections={[
        {
          title: 'Valor inicial',
          good: { caption: '"Qualquer estado" vem marcado e não filtra nada.', node: <Select selectedOption={any} options={states} onChange={() => {}} ariaLabel="Estado" expandToViewport /> },
          bad: { caption: 'Começar já filtrado esconde itens sem aviso.', node: <Select selectedOption={states[2]} options={states} onChange={() => {}} ariaLabel="Estado filtrado" expandToViewport /> },
        },
      ]}
      tips={['Liste todos os valores possíveis da propriedade.', 'O filtro vale assim que o valor é escolhido.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Select', ...(v.text ? ['TextFilter'] : [])],
      extraImports: [useStateImport],
      setup: [
        "const any = { value: '', label: 'Qualquer estado' }",
        'const [state, setState] = useState(any)',
        ...(v.text ? ["const [text, setText] = useState('')"] : []),
        "const instances = [{ name: 'web-01', state: 'ligada' }, { name: 'fila-01', state: 'parada' }]",
        `const items = instances.filter((i) => (!state.value || i.state === state.value)${v.text ? ' && i.name.includes(text)' : ''})`,
        '',
      ],
      body: [
        '<>',
        on('text', v.text, '  <TextFilter filteringText={text} onChange={({ detail }) => setText(detail.filteringText)} />'),
        '  <Select',
        '    selectedOption={state}',
        "    options={[any, { value: 'ligada', label: 'ligada' }, { value: 'parada', label: 'parada' }]}",
        '    onChange={({ detail }) => setState(detail.selectedOption as typeof any)}',
        line('    ariaLabel="Estado"'),
        on('inline', v.inline, '    inlineLabelText="Estado"'),
        '  />',
        on('count', v.count, '  <p>{items.length} resultado(s)</p>'),
        '  <ul>{items.map((i) => <li key={i.name}>{i.name}</li>)}</ul>',
        '</>',
      ],
    }),
  props: propTable<SelectProps>()([
    { name: 'selectedOption', type: 'Option | null', default: '—', description: 'Valor do filtro; "Qualquer …" não filtra.' },
    { name: 'options', type: 'ReadonlyArray<Option>', default: '[]', description: 'Todos os valores da propriedade.' },
    { name: 'onChange', type: '({ detail: { selectedOption } }) => void', default: '—', description: 'Aplica o filtro.' },
    { name: 'inlineLabelText', type: 'string', default: '—', description: 'Nome da propriedade no próprio campo.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome para o leitor de tela.' },
  ]),
}

export default doc
