import { SelectPanel } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Item = ComponentProps<typeof SelectPanel>['items'][number]
const all: Item[] = ['bug', 'documentação', 'duplicada', 'melhoria', 'ajuda bem-vinda', 'pergunta'].map((text) => ({ id: text, text }))

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('')
  const [many, setMany] = useState<Item[]>([])
  const [one, setOne] = useState<Item | undefined>()
  const common = {
    open,
    onOpenChange: setOpen,
    title: String(values.title),
    subtitle: values.subtitle ? 'Ajudam a organizar as issues.' : undefined,
    variant: values.variant as 'anchored',
    placeholder: 'Etiquetas',
    placeholderText: 'Filtrar etiquetas',
    items: all.filter((item) => item.text?.includes(filter.toLowerCase())),
    filterValue: filter,
    onFilterChange: setFilter,
    onCancel: values.variant === 'modal' ? () => setOpen(false) : undefined,
  }
  return values.multiple ? (
    <SelectPanel {...common} selected={many} onSelectedChange={setMany} />
  ) : (
    <SelectPanel {...common} selected={one} onSelectedChange={setOne} />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Aplicar etiquetas'),
    bool('subtitle', 'Subtítulo', false, { prop: 'subtitle' }),
    bool('multiple', 'Várias escolhas', true, { prop: false }),
    choice('variant', 'Variante', 'anchored', [['anchored', 'Ancorado'], ['modal', 'Modal']]),
  ],
  Preview: ({ values }) => <Demo key={`${values.multiple}-${values.variant}`} values={values} />,
  Usage: () => <Usage intro="Um painel com busca para escolher um ou vários itens de uma lista grande." tips={['Filtre conforme a pessoa digita.', 'Para uma lista curta de ações, use ActionMenu.', 'A variante modal pede confirmação com Salvar e Cancelar.']} />,
  code: (v) =>
    example({
      imports: ['SelectPanel'],
      extraImports: [{ text: "import { useState, type ComponentProps } from 'react'" }],
      setup: [
        line("type Item = ComponentProps<typeof SelectPanel>['items'][number]"),
        line('const [open, setOpen] = useState(false)'),
        line("const [filter, setFilter] = useState('')"),
        line(v.multiple ? 'const [selected, setSelected] = useState<Item[]>([])' : 'const [selected, setSelected] = useState<Item | undefined>()', 'multiple'),
        line("const items = [{ id: '1', text: 'bug' }, { id: '2', text: 'melhoria' }]"),
      ],
      body: jsx('SelectPanel', [
        str('title', v.title), !!v.subtitle && { key: 'subtitle', text: 'subtitle="Ajudam a organizar as issues."' }, str('variant', v.variant, 'anchored'), v.variant === 'modal' && { key: 'variant', text: 'onCancel={() => setOpen(false)}' },
        { text: 'open={open}' }, { text: 'onOpenChange={setOpen}' }, { text: 'items={items.filter((item) => item.text.includes(filter.toLowerCase()))}' },
        { key: 'multiple', text: 'selected={selected}' }, { key: 'multiple', text: 'onSelectedChange={setSelected}' }, { text: 'onFilterChange={setFilter}' },
      ]),
    }),
  props: propTable<ComponentProps<typeof SelectPanel>>()([
    { name: 'items', type: '{ id, text }[]', default: 'obrigatório', description: 'Opções já filtradas.' },
    { name: 'open', type: 'boolean', default: 'obrigatório', description: 'Aberto.' },
    { name: 'onOpenChange', type: '(aberto, gesto) => void', default: 'obrigatório', description: 'Ao abrir e fechar.' },
    { name: 'selected', type: 'item | item[]', default: 'obrigatório', description: 'Um item ou lista (várias escolhas).' },
    { name: 'onSelectedChange', type: '(escolhidos) => void', default: 'obrigatório', description: 'Ao escolher.' },
    { name: 'onFilterChange', type: '(texto) => void', default: 'obrigatório', description: 'Ao digitar na busca.' },
    { name: 'title', type: 'string', default: 'automático', description: 'Título do painel.' },
    { name: 'variant', type: "'anchored' | 'modal'", default: "'anchored'", description: 'Preso ao botão ou no centro.' },
  ]),
}
export default doc
