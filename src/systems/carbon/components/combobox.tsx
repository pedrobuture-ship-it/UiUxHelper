import { ComboBox, type ComboBoxProps } from '@carbon/react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = ['Belo Horizonte', 'Curitiba', 'Fortaleza', 'Manaus', 'Porto Alegre', 'Recife', 'Salvador', 'São Paulo']
const plain = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const doc: ComponentDoc = {
  controls: [
    txt('titleText', 'Rótulo', 'Cidade'),
    txt('placeholder', 'Exemplo', 'Comece a digitar'),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('allowCustomValue', 'Aceita texto livre', false, { hint: 'A pessoa pode ficar com um valor fora da lista.' }),
    bool('invalid', 'Erro'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 280 }}>
      <ComboBox id="carbon-combobox" autoAlign onChange={() => {}} items={items} titleText={String(values.titleText)} placeholder={String(values.placeholder)} size={values.size as 'md'} allowCustomValue={values.allowCustomValue as boolean} invalid={values.invalid as boolean} invalidText="Escolha uma cidade" disabled={values.disabled as boolean} shouldFilterItem={({ item, inputValue }) => plain(item).includes(plain(inputValue ?? ''))} />
    </div>
  ),
  Usage: () => <Usage intro="Lista com busca: a pessoa digita e as opções se filtram. Para listas longas." tips={['Filtre ignorando acentos: "sao" deve achar "São Paulo".', 'O filtro não vem ligado; passe shouldFilterItem.']} />,
  code: (v) =>
    example({
      imports: ['ComboBox'],
      setup: [{ text: "const items = ['Curitiba', 'Recife', 'São Paulo']" }],
      body: jsx('ComboBox', [{ text: 'id="cidade"' }, { text: 'items={items}' }, { text: 'onChange={({ selectedItem }) => console.log(selectedItem)}' }, str('titleText', v.titleText), str('placeholder', v.placeholder, ''), str('size', v.size, 'md'), flag('allowCustomValue', v.allowCustomValue), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Escolha uma cidade"' } : false, flag('disabled', v.disabled), { text: "shouldFilterItem={({ item, inputValue }) => item.toLowerCase().includes((inputValue ?? '').toLowerCase())}" }]),
    }),
  props: propTable<ComboBoxProps<string>>()([
    { name: 'items', type: 'Item[]', default: 'obrigatório', description: 'Opções.' },
    { name: 'titleText', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'shouldFilterItem', type: '({ item, inputValue }) => boolean', default: 'sempre true', description: 'Filtro enquanto digita.' },
    { name: 'allowCustomValue', type: 'boolean', default: 'false', description: 'Aceita valor fora da lista.' },
    { name: 'onChange', type: '({ selectedItem }) => void', default: 'obrigatório', description: 'Ao escolher.' },
  ]),
}
export default doc
