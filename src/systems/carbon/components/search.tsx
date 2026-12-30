import { ExpandableSearch, Search, type SearchProps } from '@carbon/react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Exemplo', 'Buscar pedidos'),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('expandable', 'Recolhida', false, { prop: false, hint: 'Começa só como ícone (ExpandableSearch).' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => {
    const common = { id: 'carbon-search', labelText: 'Buscar', closeButtonLabelText: 'Limpar', placeholder: String(values.placeholder), size: values.size as SearchProps['size'], disabled: values.disabled as boolean }
    return <div style={{ width: 320, maxWidth: '100%' }}>{values.expandable ? <ExpandableSearch {...common} /> : <Search {...common} />}</div>
  },
  Usage: () => <Usage intro="Campo de busca, com ícone e botão de limpar." tips={['Diga no exemplo o que se busca: "Buscar pedidos" e não só "Buscar".', 'Recolhida serve a barras apertadas, como a de uma tabela.']} />,
  code: (v) => {
    const name = v.expandable ? 'ExpandableSearch' : 'Search'
    return example({ imports: [name], body: jsx(name, [{ text: 'labelText="Buscar"' }, str('placeholder', v.placeholder), str('size', v.size, 'md'), flag('disabled', v.disabled)]) })
  },
  props: propTable<SearchProps>()([
    { name: 'labelText', type: 'ReactNode', default: 'obrigatório', description: 'Nome do campo para leitores de tela.' },
    { name: 'placeholder', type: 'string', default: "'Search'", description: 'Texto dentro do campo.' },
    { name: 'closeButtonLabelText', type: 'string', default: "'Clear search input'", description: 'Nome do botão limpar.' },
    { name: 'onChange', type: 'ChangeEventHandler', default: '—', description: 'A cada tecla.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}
export default doc
