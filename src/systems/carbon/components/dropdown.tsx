import { Dropdown, type DropdownProps } from '@carbon/react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = ['Desenvolvimento', 'Homologação', 'Produção']

const doc: ComponentDoc = {
  controls: [
    txt('titleText', 'Rótulo', 'Ambiente'),
    txt('label', 'Texto sem escolha', 'Escolha um'),
    choice('type', 'Formato', 'default', [['default', 'Campo'], ['inline', 'Em linha', 'Sem moldura, para filtros em barras.']]),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    choice('direction', 'Abre', 'bottom', [['bottom', 'Abaixo'], ['top', 'Acima']]),
    bool('invalid', 'Erro'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.type === 'inline' ? undefined : 280 }}>
      <Dropdown id="carbon-dropdown" autoAlign items={items} titleText={String(values.titleText)} label={String(values.label)} type={values.type as 'inline'} size={values.size as 'md'} direction={values.direction as 'top'} invalid={values.invalid as boolean} invalidText="Obrigatório" disabled={values.disabled as boolean} />
    </div>
  ),
  Usage: () => <Usage intro="Escolha de uma opção numa lista aberta pelo próprio Carbon, que aceita itens ricos. Em formulários simples, Select costuma bastar." tips={['Ordene as opções de forma previsível.', 'Acima de umas 15 opções, ofereça busca com ComboBox.']} />,
  code: (v) => example({ imports: ['Dropdown'], setup: [{ text: `const items = ${JSON.stringify(items).replace(/"/g, "'")}` }], body: jsx('Dropdown', [{ text: 'id="ambiente"' }, { text: 'items={items}' }, str('titleText', v.titleText), str('label', v.label), str('type', v.type, 'default'), str('size', v.size, 'md'), str('direction', v.direction, 'bottom'), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Obrigatório"' } : false, flag('disabled', v.disabled)]) }),
  props: propTable<DropdownProps<string>>()([
    { name: 'items', type: 'Item[]', default: 'obrigatório', description: 'Opções.' },
    { name: 'itemToString', type: '(item) => string', default: '—', description: 'Texto de cada item.' },
    { name: 'titleText', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'label', type: 'ReactNode', default: 'obrigatório', description: 'Texto antes de escolher.' },
    { name: 'onChange', type: '({ selectedItem }) => void', default: '—', description: 'Ao escolher.' },
    { name: 'type', type: "'default' | 'inline'", default: "'default'", description: 'Formato.' },
    { name: 'direction', type: "'top' | 'bottom'", default: "'bottom'", description: 'Para onde abre.' },
  ]),
}
export default doc
