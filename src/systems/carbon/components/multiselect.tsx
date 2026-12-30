import { FilterableMultiSelect, MultiSelect, type MultiSelectProps } from '@carbon/react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = ['Financeiro', 'Jurídico', 'Marketing', 'Produto', 'Suporte', 'Vendas']

const doc: ComponentDoc = {
  controls: [
    txt('titleText', 'Rótulo', 'Áreas'),
    bool('filterable', 'Com busca', false, { prop: false, hint: 'Troca para FilterableMultiSelect.' }),
    choice('selectionFeedback', 'Marcados sobem', 'top-after-reopen', [['top', 'Na hora'], ['top-after-reopen', 'Ao reabrir'], ['fixed', 'Nunca']]),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('invalid', 'Erro'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => {
    const common = { id: 'carbon-multiselect', autoAlign: true, items, titleText: String(values.titleText), size: values.size as 'md', selectionFeedback: values.selectionFeedback as 'top', invalid: values.invalid as boolean, invalidText: 'Escolha ao menos uma', disabled: values.disabled as boolean }
    return <div style={{ width: 300 }}>{values.filterable ? <FilterableMultiSelect key="f" {...common} placeholder="Filtrar" /> : <MultiSelect key="m" {...common} label="Escolha" />}</div>
  },
  Usage: () => <Usage intro="Várias escolhas numa lista. O contador no campo mostra quantas estão marcadas e limpa tudo." tips={['Com poucas opções, um grupo de Checkbox é mais claro.']} />,
  code: (v) => {
    const name = v.filterable ? 'FilterableMultiSelect' : 'MultiSelect'
    return example({ imports: [name], setup: [{ text: "const items = ['Produto', 'Suporte', 'Vendas']" }], body: jsx(name, [{ text: 'id="areas"' }, { text: 'items={items}' }, str('titleText', v.titleText), !v.filterable && { key: 'filterable', text: 'label="Escolha"' }, str('selectionFeedback', v.selectionFeedback, 'top-after-reopen'), str('size', v.size, 'md'), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Escolha ao menos uma"' } : false, flag('disabled', v.disabled)]) })
  },
  props: propTable<MultiSelectProps<string>>()([
    { name: 'items', type: 'Item[]', default: 'obrigatório', description: 'Opções.' },
    { name: 'label', type: 'ReactNode', default: 'obrigatório', description: 'Texto do campo.' },
    { name: 'initialSelectedItems', type: 'Item[]', default: '[]', description: 'Marcados no início.' },
    { name: 'selectionFeedback', type: "'top' | 'fixed' | 'top-after-reopen'", default: "'top-after-reopen'", description: 'Ordem dos marcados.' },
    { name: 'onChange', type: '({ selectedItems }) => void', default: '—', description: 'A cada mudança.' },
  ]),
}
export default doc
