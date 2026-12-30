import { useState } from 'react'
import { SearchInput, type SearchInputProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const [current, setCurrent] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const results = values.extra === 'results' || values.extra === 'navigate'
  return (
    <SearchInput
      aria-label="Buscar"
      placeholder={String(values.placeholder)}
      value={value}
      isDisabled={values.isDisabled as boolean}
      resetButtonLabel="Limpar"
      submitSearchButtonLabel="Buscar"
      openMenuButtonAriaLabel="Busca avançada"
      previousNavigationButtonAriaLabel="Anterior"
      nextNavigationButtonAriaLabel="Próximo"
      hasWordsAttrLabel="Contém as palavras"
      advancedSearchDelimiter=":"
      attributes={values.extra === 'advanced' ? [{ attr: 'owner', display: 'Responsável' }, { attr: 'tag', display: 'Rótulo' }] : undefined}
      resultsCount={results && value ? (values.extra === 'navigate' ? `${current} / 3` : 3) : undefined}
      onPreviousClick={values.extra === 'navigate' ? () => setCurrent(current === 1 ? 3 : current - 1) : undefined}
      onNextClick={values.extra === 'navigate' ? () => setCurrent(current === 3 ? 1 : current + 1) : undefined}
      onSearch={values.submit ? () => {} : undefined}
      expandableInput={values.expandable ? { isExpanded: expanded, onToggleExpand: () => setExpanded(!expanded), toggleAriaLabel: 'Abrir busca' } : undefined}
      onChange={(_, v) => setValue(v)}
      onClear={() => setValue('')}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto de exemplo', 'Buscar por nome'),
    choice('extra', 'Recursos', 'none', [
      ['none', 'Simples'],
      ['results', 'Contagem', 'Mostra quantos resultados há.'],
      ['navigate', 'Navegar', 'Setas para pular entre ocorrências.'],
      ['advanced', 'Avançada', 'Painel para buscar por atributos.'],
    ], { prop: false }),
    bool('submit', 'Botão de buscar', false, { prop: 'onSearch' }),
    bool('expandable', 'Recolhida', false, { prop: 'expandableInput', hint: 'Começa só com o ícone.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide" style={{ minHeight: values.extra === 'advanced' ? 320 : undefined }}>
      <Demo key={String(values.extra)} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Search input é o campo de <b>busca</b>, com limpar, contagem, navegação entre ocorrências e busca por
          atributos.
        </>
      }
      sections={[
        {
          title: 'Retorno',
          good: { caption: 'A contagem confirma que a busca aconteceu.', node: <SearchInput aria-label="Buscar" value="log" resultsCount="3" resetButtonLabel="Limpar" onClear={() => {}} /> },
          bad: { caption: 'Sem contagem nem mensagem, não se sabe se filtrou.', node: <SearchInput aria-label="Buscar" value="log" /> },
        },
      ]}
      tips={['Busca avançada faz sentido quando há poucos atributos conhecidos; para filtros, use a Toolbar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SearchInput'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), ...(v.expandable ? [line('const [isExpanded, setExpanded] = useState(false)', 'expandable')] : []), line('')],
      body: jsx('SearchInput', [
        { text: 'aria-label="Buscar"' },
        !!v.placeholder && str('placeholder', v.placeholder),
        { text: 'value={value}' },
        { text: 'onChange={(_, v) => setValue(v)}' },
        { text: "onClear={() => setValue('')}" },
        raw('extra', v.extra === 'results', 'resultsCount={3}'),
        raw('extra', v.extra === 'navigate', 'resultsCount="1 / 3" onNextClick={() => {}} onPreviousClick={() => {}}'),
        raw('extra', v.extra === 'advanced', "attributes={[{ attr: 'owner', display: 'Responsável' }]} advancedSearchDelimiter=\":\""),
        raw('submit', v.submit, 'onSearch={() => {}}'),
        raw('expandable', v.expandable, "expandableInput={{ isExpanded, onToggleExpand: () => setExpanded(!isExpanded), toggleAriaLabel: 'Abrir busca' }}"),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<SearchInputProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Termo buscado.' },
    { name: 'onChange', type: '(event, value) => void', default: '—', description: 'A cada tecla.' },
    { name: 'onClear', type: '(event) => void', default: '—', description: 'Mostra o botão de limpar.' },
    { name: 'onSearch', type: '(event, value, attributes) => void', default: '—', description: 'Mostra o botão de buscar.' },
    { name: 'resultsCount', type: 'number | string', default: '—', description: 'Quantidade de resultados.' },
    { name: 'onNextClick', type: '(event) => void', default: '—', description: 'Próxima ocorrência.' },
    { name: 'onPreviousClick', type: '(event) => void', default: '—', description: 'Ocorrência anterior.' },
    { name: 'attributes', type: 'string[] | { attr, display }[]', default: '[]', description: 'Campos da busca avançada.' },
    { name: 'expandableInput', type: '{ isExpanded, onToggleExpand, toggleAriaLabel }', default: '—', description: 'Busca que abre a partir do ícone.' },
    { name: 'hint', type: 'string', default: '—', description: 'Sugestão de preenchimento em cinza.' },
  ]),
}

export default doc
