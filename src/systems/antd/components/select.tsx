import { Select, type SelectProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, lines, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const flat = [
  { value: 'pr', label: 'Paraná' },
  { value: 'sc', label: 'Santa Catarina' },
  { value: 'rs', label: 'Rio Grande do Sul' },
  { value: 'sp', label: 'São Paulo' },
  { value: 'mg', label: 'Minas Gerais' },
  { value: 'ba', label: 'Bahia' },
]
const grouped = [
  { label: 'Sul', options: flat.slice(0, 3) },
  { label: 'Outras regiões', options: flat.slice(3) },
]

// Compara sem acento e sem diferenciar maiúsculas.
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Seleção', '', [
      ['', 'Única'],
      ['multiple', 'Várias'],
      ['tags', 'Etiquetas', 'A pessoa também pode criar opções digitando.'],
    ]),
    txt('placeholder', 'Texto de exemplo', 'Escolha o estado'),
    bool('showSearch', 'Busca digitando'),
    bool('groups', 'Agrupar opções', false, { prop: 'options' }),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('allowClear', 'Botão de limpar'),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <Select
      key={`${v.mode}`}
      className="an-field"
      aria-label="Estado"
      mode={(v.mode || undefined) as SelectProps['mode']}
      options={(v.groups ? grouped : flat) as SelectProps['options']}
      defaultValue={v.mode ? ['pr', 'sc'] : undefined}
      placeholder={String(v.placeholder)}
      // Sem acento também acha: "parana" encontra "Paraná".
      showSearch={v.showSearch ? { optionFilterProp: 'label', filterOption: (input, option) => plain(String(option?.label)).includes(plain(input)) } : false}
      size={v.size as Size}
      variant={v.variant as FieldVariant}
      status={(v.status || undefined) as SelectProps['status']}
      allowClear={v.allowClear as boolean}
      loading={v.loading as boolean}
      disabled={v.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Lista suspensa no lugar do <code>select</code> nativo, com busca, escolha múltipla e grupos.
        </>
      }
      sections={[
        {
          title: 'Quantas opções',
          good: { caption: 'Muitas opções, com busca.', node: <Select aria-label="Estado" showSearch={{ optionFilterProp: 'label' }} placeholder="Estado" options={flat} style={{ width: 200 }} /> },
          bad: {
            caption: 'Menos de cinco: um rádio mostra tudo de uma vez.',
            node: <Select aria-label="Plano" placeholder="Plano" style={{ width: 200 }} options={[{ value: 'm', label: 'Mensal' }, { value: 'a', label: 'Anual' }]} />,
          },
        },
      ]}
      tips={['Se a pessoa pode escrever o que quiser, use AutoComplete.', 'Listas muito longas são desenhadas aos poucos (virtual).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Select'],
      setup: v.groups
        ? lines(["const options = [{ label: 'Sul', options: [{ value: 'pr', label: 'Paraná' }] }]", 'groups'], '')
        : lines("const options = [{ value: 'pr', label: 'Paraná' }, { value: 'sc', label: 'Santa Catarina' }]", ''),
      body: jsx('Select', [
        line('aria-label="Estado"'),
        str('mode', v.mode, ''),
        line('options={options}'),
        str('placeholder', v.placeholder, ''),
        !!v.showSearch && { key: 'showSearch', text: "showSearch={{ optionFilterProp: 'label' }}" },
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('allowClear', v.allowClear),
        flag('loading', v.loading),
        flag('disabled', v.disabled),
        line('style={{ width: 260 }}'),
      ]),
    }),
  props: propTable<SelectProps>()([
    { name: 'options', type: '{ value, label, disabled, options }[]', default: '—', description: 'Opções e grupos.' },
    { name: 'value', type: 'string | number | array', default: '—', description: 'Escolha controlada.' },
    { name: 'mode', type: "'multiple' | 'tags'", default: '—', description: 'Várias escolhas.' },
    { name: 'showSearch', type: 'boolean | { optionFilterProp, filterOption, onSearch }', default: '—', description: 'Busca.' },
    { name: 'maxCount', type: 'number', default: '—', description: 'Máximo de escolhas.' },
    { name: 'maxTagCount', type: "number | 'responsive'", default: '—', description: 'Etiquetas visíveis.' },
    { name: 'allowClear', type: 'boolean', default: 'false', description: 'Botão de limpar.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Indicador de carga.' },
    { name: 'popupRender', type: '(menu) => ReactNode', default: '—', description: 'Conteúdo extra na lista.' },
    { name: 'onChange', type: '(value, option) => void', default: '—', description: 'Mudou a escolha.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
