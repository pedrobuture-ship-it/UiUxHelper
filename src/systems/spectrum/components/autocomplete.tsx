import { Menu, MenuItem, SearchField } from '@react-spectrum/s2'
import { Autocomplete, useFilter, type AutocompleteProps } from '@react-spectrum/s2/Autocomplete'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useState } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const cities = ['Belém', 'Brasília', 'Curitiba', 'Florianópolis', 'Recife', 'São Paulo']
const list = style({ marginTop: 8 })

function Demo({ v }: { v: Partial<Values> }) {
  const filters = useFilter({ sensitivity: 'base' })
  const match = filters[(v.match ?? 'contains') as 'contains' | 'startsWith']
  const [chosen, setChosen] = useState('')
  return (
    <div className="sp-narrow">
      <Autocomplete
        filter={match}
        disableAutoFocusFirst={v.disableAutoFocusFirst as boolean}
        disableVirtualFocus={v.disableVirtualFocus as boolean}
      >
        <SearchField aria-label="Buscar cidade" />
        <Menu aria-label="Cidades" items={cities.map((name) => ({ name }))} styles={list} onAction={(key) => setChosen(String(key))}>
          {(city) => <MenuItem id={city.name}>{city.name}</MenuItem>}
        </Menu>
      </Autocomplete>
      <p role="status">{chosen && `Escolhida: ${chosen}`}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('match', 'Como comparar', 'contains', [['contains', 'Em qualquer parte'], ['startsWith', 'Só no começo']], { prop: 'filter' }),
    bool('disableAutoFocusFirst', 'Não destacar o primeiro'),
    bool('disableVirtualFocus', 'Foco de verdade nos itens', false, { hint: 'O padrão mantém o cursor no campo enquanto as setas andam pela lista.' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.match}-${values.disableVirtualFocus}`} v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Autocomplete <b>liga um campo de busca a uma lista</b> (Menu, ListView, TagGroup…) e filtra enquanto a pessoa digita. Para escolher um valor dentro de um
          formulário, use <b>ComboBox</b>.
        </>
      }
      sections={[
        {
          title: 'Comparação',
          good: { caption: 'sensitivity “base” acha “Brasília” mesmo digitando “brasilia”.', node: <span>brasilia → Brasília</span> },
          bad: { caption: 'Comparar o texto cru obriga a acertar acentos e maiúsculas.', node: <span>brasilia → nada</span> },
        },
      ]}
      tips={['Ele não desenha nada sozinho: a aparência é do campo e da lista.', 'Dentro de um Popover, ponha autoFocus no campo de busca.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Menu', 'MenuItem', 'SearchField'],
      extraImports: ["import { Autocomplete, useFilter } from '@react-spectrum/s2/Autocomplete'", useStateImport],
      setup: [
        { key: 'match', text: `let { ${v.match} } = useFilter({ sensitivity: 'base' })` },
        line("let [chosen, setChosen] = useState('')"),
      ],
      body: jsx(
        'Autocomplete',
        [{ key: 'match', text: `filter={${v.match}}` }, flag('disableAutoFocusFirst', v.disableAutoFocusFirst), flag('disableVirtualFocus', v.disableVirtualFocus)],
        [
          line('<SearchField aria-label="Buscar cidade" />'),
          line('<Menu aria-label="Cidades" onAction={(key) => setChosen(String(key))}>'),
          line('  <MenuItem id="Belém">Belém</MenuItem>'),
          line('  <MenuItem id="Recife">Recife</MenuItem>'),
          line('</Menu>'),
        ],
      ),
    }),
  props: propTable<AutocompleteProps<object>>()([
    { name: 'filter', type: '(textValue, inputValue) => boolean', default: '—', description: 'Decide o que fica na lista.' },
    { name: 'inputValue', type: 'string', default: '—', description: 'Texto da busca, controlado.' },
    { name: 'defaultInputValue', type: 'string', default: "''", description: 'Texto inicial.' },
    { name: 'onInputChange', type: '(value: string) => void', default: '—', description: 'Avisa cada mudança; útil para buscar no servidor.' },
    { name: 'disableAutoFocusFirst', type: 'boolean', default: 'false', description: 'Não destaca o primeiro resultado sozinho.' },
    { name: 'disableVirtualFocus', type: 'boolean', default: 'false', description: 'Move o foco de verdade para os itens.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um campo de texto e uma coleção.' },
  ]),
}

export default doc
