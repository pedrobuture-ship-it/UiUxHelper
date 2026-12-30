import { Autocomplete, FormControl } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = ['JavaScript', 'TypeScript', 'Python', 'Ruby', 'Rust', 'Go', 'Java', 'Kotlin', 'Swift', 'Elixir'].map((text) => ({ id: text, text }))

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<string[]>([])
  return (
    <div style={{ width: 'min(300px, 100%)' }}>
      <FormControl disabled={values.disabled as boolean}>
        <FormControl.Label id="rotulo-linguagem">Linguagem</FormControl.Label>
        <Autocomplete>
          <Autocomplete.Input block openOnFocus={values.openOnFocus as boolean} loading={values.loading as boolean} loaderText="Carregando" />
          <Autocomplete.Overlay>
            <Autocomplete.Menu
              aria-labelledby="rotulo-linguagem"
              items={items}
              selectedItemIds={selected}
              selectionVariant={values.multiple ? 'multiple' : 'single'}
              onSelectedChange={(chosen: unknown) => setSelected([chosen ?? []].flat().map((item) => (item as { id: string }).id))}
              emptyStateText="Nenhuma linguagem encontrada"
              loading={values.loading as boolean}
            />
          </Autocomplete.Overlay>
        </Autocomplete>
      </FormControl>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('openOnFocus', 'Abrir ao focar', true),
    bool('multiple', 'Várias escolhas', false, { prop: 'selectionVariant' }),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.multiple)} values={values} />,
  Usage: () => <Usage intro="Um campo de texto que sugere valores de uma lista enquanto se digita." tips={['Use quando há muitas opções e a pessoa sabe o que procura.', 'Sempre diga quando nada foi encontrado.']} />,
  code: (v) =>
    example({
      imports: ['Autocomplete', 'FormControl'],
      setup: [line("const items = [{ id: 'ts', text: 'TypeScript' }, { id: 'rs', text: 'Rust' }]")],
      body: jsx('FormControl', [flag('disabled', v.disabled)], [
        line('<FormControl.Label id="rotulo-linguagem">Linguagem</FormControl.Label>'),
        line('<Autocomplete>'),
        line(`  <Autocomplete.Input${v.openOnFocus ? ' openOnFocus' : ''}${v.loading ? ' loading' : ''} />`, v.loading ? 'loading' : 'openOnFocus'),
        line('  <Autocomplete.Overlay>'),
        line('    <Autocomplete.Menu'),
        line('      aria-labelledby="rotulo-linguagem"'),
        line('      items={items}'),
        line('      selectedItemIds={[]}'),
        ...(v.multiple ? [line('      selectionVariant="multiple"', 'multiple')] : []),
        line('    />'),
        line('  </Autocomplete.Overlay>'),
        line('</Autocomplete>'),
      ]),
    }),
  props: propTable<ComponentProps<typeof Autocomplete.Menu> & ComponentProps<typeof Autocomplete.Input>>()([
    { name: 'items', type: '{ id, text }[]', default: 'obrigatório', description: 'Sugestões (em Menu).' },
    { name: 'selectedItemIds', type: 'string[]', default: 'obrigatório', description: 'Escolhidos (em Menu).' },
    { name: 'selectionVariant', type: "'single' | 'multiple'", default: "'single'", description: 'Uma ou várias (em Menu).' },
    { name: 'onSelectedChange', type: '(escolhidos) => void', default: '—', description: 'Ao escolher (em Menu).' },
    { name: 'emptyStateText', type: 'ReactNode', default: "'No selectable options'", description: 'Nada encontrado (em Menu).' },
    { name: 'openOnFocus', type: 'boolean', default: 'false', description: 'Abre ao focar (em Input).' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Buscando (em Input e Menu).' },
  ]),
}
export default doc
