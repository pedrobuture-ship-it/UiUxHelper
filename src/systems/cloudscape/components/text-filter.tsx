import { useState } from 'react'
import TextFilter, { type TextFilterProps } from '@cloudscape-design/components/text-filter'
import { flag, jsx, line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { instances } from '../data'
import { example, on, opt, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [text, setText] = useState('')
  const found = instances.filter((i) => i.name.includes(text.toLowerCase()))
  return (
    <div className="cs-field">
      <TextFilter
        filteringText={text}
        onChange={({ detail }) => setText(detail.filteringText)}
        filteringPlaceholder={opt(values.placeholder)}
        filteringAriaLabel="Buscar instâncias"
        filteringClearAriaLabel="Limpar busca"
        countText={values.count && text ? `${found.length} resultado(s)` : undefined}
        loading={values.loading as boolean}
        disabled={values.disabled as boolean}
      />
      <ul>
        {found.map((i) => (
          <li key={i.id}>{i.name}</li>
        ))}
      </ul>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto do campo', 'Buscar instâncias', { prop: 'filteringPlaceholder' }),
    bool('count', 'Contagem de resultados', true, { prop: 'countText', hint: 'Aparece quando há texto digitado.' }),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A busca <b>mais simples</b> de uma coleção, como tabelas e cartões. Se a maioria das pessoas tem menos de cinco
          itens, nem precisa de filtro.
        </>
      }
      sections={[
        {
          title: 'O que filtrar',
          good: { caption: 'A coleção toda, com a contagem ao lado.', node: <Demo values={{ count: true, placeholder: 'Buscar por nome' }} /> },
          bad: { caption: 'Sem texto de apoio nem contagem.', node: <Demo values={{}} /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextFilter'],
      extraImports: [useStateImport],
      setup: [line("const [text, setText] = useState('')"), line('')],
      body: jsx('TextFilter', [
        { text: 'filteringText={text}' },
        { text: 'onChange={({ detail }) => setText(detail.filteringText)}' },
        !!v.placeholder && { key: 'placeholder', text: `filteringPlaceholder={${JSON.stringify(v.placeholder)}}` },
        { text: 'filteringAriaLabel="Buscar instâncias"' },
        on('count', v.count, "countText={text ? '3 resultados' : undefined}"),
        flag('loading', v.loading),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TextFilterProps>()([
    { name: 'filteringText', type: 'string', default: '—', description: 'Texto da busca.' },
    { name: 'onChange', type: '({ detail: { filteringText } }) => void', default: '—', description: 'Cada tecla.' },
    { name: 'onDelayedChange', type: '({ detail }) => void', default: '—', description: 'Depois de uma pausa, para buscar no servidor.' },
    { name: 'countText', type: 'string', default: '—', description: 'Quantos resultados.' },
    { name: 'filteringPlaceholder', type: 'string', default: '—', description: 'Texto sem busca.' },
    { name: 'filteringAriaLabel', type: 'string', default: '—', description: 'Nome para o leitor de tela.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Buscando.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
  ]),
}

export default doc
