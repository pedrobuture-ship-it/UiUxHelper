import { useState } from 'react'
import { Tokenizer, type TokenizerProps } from '@astryxdesign/core/Tokenizer'
import { createStaticSource } from '@astryxdesign/core/Typeahead'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { cities } from '../data'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

const source = createStaticSource(cities)

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState([cities[3]])
  return (
    <div className="ax-wide">
      <Tokenizer
        {...fieldProps(values)}
        searchSource={source}
        value={value}
        onChange={setValue}
        placeholder="Adicione cidades"
        size={values.size as Size}
        maxEntries={Number(values.maxEntries) || undefined}
        hasCreate={values.hasCreate as boolean}
        hasClear={values.hasClear as boolean}
        hasEntriesOnFocus={values.hasEntriesOnFocus as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Cidades atendidas'),
    sizes(),
    range('maxEntries', 'Máximo de itens', 0, [0, 6, 1], { hint: '0 = sem limite.' }),
    bool('hasEntriesOnFocus', 'Lista ao focar'),
    bool('hasCreate', 'Criar itens novos'),
    bool('hasClear', 'Limpar tudo'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Tokenizer junta <b>vários itens pesquisados</b> em etiquetas dentro do campo.</>}
      sections={[
        {
          title: 'Quando há busca',
          good: { caption: 'Muitas opções, algumas escolhidas.', node: <Tokenizer label="Destinatários" searchSource={source} value={[cities[0], cities[8]]} onChange={() => {}} /> },
          bad: { caption: 'Poucas opções fixas: MultiSelector ou CheckboxList.', node: <Tokenizer label="Dias" searchSource={createStaticSource([{ id: 's', label: 'Sábado' }])} value={[]} onChange={() => {}} placeholder="Digite o dia" /> },
        },
      ]}
      tips={['Backspace no campo vazio remove a última etiqueta.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['createStaticSource', 'Tokenizer'],
      extraImports: [useStateImport, '', "const source = createStaticSource([{ id: 'bsb', label: 'Brasília' }, { id: 'rec', label: 'Recife' }])"],
      setup: ['const [value, setValue] = useState<{ id: string; label: string }[]>([])', ''],
      body: jsx('Tokenizer', [
        ...fieldLines(v),
        line('searchSource={source}'),
        line('value={value}'),
        line('onChange={setValue}'),
        line('placeholder="Adicione cidades"'),
        str('size', v.size, 'md'),
        num('maxEntries', v.maxEntries, 0),
        flag('hasEntriesOnFocus', v.hasEntriesOnFocus),
        flag('hasCreate', v.hasCreate),
        flag('hasClear', v.hasClear),
      ]),
    }),
  props: propTable<TokenizerProps<{ id: string; label: string }>>()([
    ...fieldDocs,
    { name: 'searchSource', type: 'SearchSource<T>', default: '—', description: 'Fonte da busca.' },
    { name: 'value', type: 'T[]', default: '—', description: 'Itens escolhidos.' },
    { name: 'onChange', type: '(items, change) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'maxEntries', type: 'number', default: '—', description: 'Limite de itens.' },
    { name: 'hasCreate', type: 'boolean', default: 'false', description: 'Cria item com o texto digitado.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão de limpar tudo.' },
    { name: 'hasEntriesOnFocus', type: 'boolean', default: 'false', description: 'Mostra itens antes de digitar.' },
    { name: 'renderToken', type: '(item, onRemove) => ReactNode', default: '—', description: 'Etiqueta própria.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
