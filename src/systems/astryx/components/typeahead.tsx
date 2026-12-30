import { useState } from 'react'
import { createStaticSource, Typeahead, type TypeaheadProps } from '@astryxdesign/core/Typeahead'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { cities } from '../data'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

const source = createStaticSource(cities)

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<(typeof cities)[number] | null>(null)
  return (
    <div className="ax-narrow">
      <Typeahead
        {...fieldProps(values)}
        searchSource={source}
        value={value}
        onChange={setValue}
        placeholder="Digite o nome"
        size={values.size as Size}
        hasEntriesOnFocus={values.hasEntriesOnFocus as boolean}
        hasClear={values.hasClear as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Cidade de destino'),
    sizes(),
    bool('hasEntriesOnFocus', 'Lista ao focar'),
    bool('hasClear', 'Botão de limpar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Typeahead escolhe <b>um item de uma lista grande</b> pesquisando enquanto se digita.</>}
      sections={[
        {
          title: 'Tamanho da lista',
          good: { caption: 'Centenas de cidades: busca.', node: <Typeahead label="Cidade" searchSource={source} value={cities[3]} onChange={() => {}} /> },
          bad: { caption: 'Cinco opções não pedem digitação.', node: <Typeahead label="Prioridade" searchSource={createStaticSource([{ id: 'a', label: 'Alta' }])} value={null} onChange={() => {}} placeholder="Digite a prioridade" /> },
        },
      ]}
      tips={['Para vários itens, Tokenizer.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['createStaticSource', 'Typeahead'],
      extraImports: [useStateImport, '', "const source = createStaticSource([{ id: 'bsb', label: 'Brasília' }, { id: 'rec', label: 'Recife' }])"],
      setup: ['const [value, setValue] = useState<{ id: string; label: string } | null>(null)', ''],
      body: jsx('Typeahead', [
        ...fieldLines(v),
        line('searchSource={source}'),
        line('value={value}'),
        line('onChange={setValue}'),
        line('placeholder="Digite o nome"'),
        str('size', v.size, 'md'),
        flag('hasEntriesOnFocus', v.hasEntriesOnFocus),
        !v.hasClear && line('hasClear={false}', 'hasClear'),
      ]),
    }),
  props: propTable<TypeaheadProps<{ id: string; label: string }>>()([
    ...fieldDocs,
    { name: 'searchSource', type: 'SearchSource<T>', default: '—', description: 'Busca e itens iniciais; createStaticSource para listas fixas.' },
    { name: 'value', type: 'T | null', default: '—', description: 'Item escolhido.' },
    { name: 'onChange', type: '(item: T | null) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'placeholder', type: 'string', default: "'Search…'", description: 'Texto do campo vazio.' },
    { name: 'hasEntriesOnFocus', type: 'boolean', default: 'false', description: 'Mostra itens antes de digitar.' },
    { name: 'hasClear', type: 'boolean', default: 'true', description: 'Botão para limpar.' },
    { name: 'renderItem', type: '(item) => ReactNode', default: '—', description: 'Desenho próprio dos resultados.' },
    { name: 'debounceMs', type: 'number', default: '150', description: 'Espera antes de buscar.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
