import { Select, type SelectProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

const FLAT = [
  { label: 'Design', value: 'design' },
  { label: 'Engenharia', value: 'eng' },
  { label: 'Produto', value: 'produto' },
  { label: 'Jurídico', value: 'juridico', disabled: true },
  { label: 'Marketing', value: 'mkt' },
]
const GROUPED = [
  { group: 'Criação', children: [FLAT[0], FLAT[4]] },
  { group: 'Operação', children: [FLAT[1], FLAT[2], FLAT[3]] },
]

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field">
    <Select
      key={String(v.multiple)}
      aria-label="Equipe"
      options={v.group ? GROUPED : FLAT}
      defaultValue={v.multiple ? ['design', 'eng'] : 'design'}
      placeholder="Escolha a equipe"
      multiple={v.multiple as boolean}
      filterable={v.filterable as boolean}
      creatable={v.creatable as boolean}
      clearable={v.clearable as boolean}
      loading={v.loading as boolean}
      size={v.size as SelectProps['size']}
      status={v.status as Status}
      minCollapsedNum={v.collapse ? 1 : 0}
      max={v.max ? 2 : 0}
      autoWidth={v.autoWidth as boolean}
      borderless={v.borderless as boolean}
      readonly={v.readonly as boolean}
      disabled={v.disabled as boolean}
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    bool('multiple', 'Várias escolhas'),
    bool('filterable', 'Busca', false, { prop: 'filterable' }),
    bool('creatable', 'Criar opção', false, { hint: 'Precisa da busca ligada.' }),
    bool('group', 'Em grupos', false, { prop: 'options' }),
    sizeControl(),
    statusControl(),
    bool('collapse', 'Resumir etiquetas', false, { prop: 'minCollapsedNum' }),
    bool('max', 'Máximo de 2', false, { prop: 'max' }),
    bool('clearable', 'Botão de limpar', true),
    bool('loading', 'Carregando'),
    bool('autoWidth', 'Largura do conteúdo', false, { prop: 'autoWidth' }),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Select <b>guarda muitas opções em pouco espaço</b>, para escolher uma ou várias.</>}
      sections={[
        {
          title: 'Muitas opções',
          good: { caption: 'Com busca, achar um item numa lista longa é rápido.', node: <div className="td-field"><Select filterable placeholder="Busque o país" options={['Angola', 'Brasil', 'Cabo Verde', 'Moçambique', 'Portugal', 'Timor-Leste'].map((l) => ({ label: l, value: l }))} /></div> },
          bad: { caption: 'Duas opções escondidas atrás de um clique: um Radio mostra as duas.', node: <div className="td-field"><Select defaultValue="s" options={[{ label: 'Sim', value: 's' }, { label: 'Não', value: 'n' }]} /></div> },
        },
      ]}
      tips={['O painel precisa abrir dentro da área visível.', 'Select escolhe um valor; para disparar ações, use Dropdown.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Select'],
      setup: v.group
        ? lines(
            'const options = [',
            "  { group: 'Criação', children: [{ label: 'Design', value: 'design' }] },",
            "  { group: 'Operação', children: [{ label: 'Engenharia', value: 'eng' }] },",
            ']',
          )
        : lines(
            'const options = [',
            "  { label: 'Design', value: 'design' },",
            "  { label: 'Engenharia', value: 'eng' },",
            "  { label: 'Jurídico', value: 'juridico', disabled: true },",
            ']',
          ),
      body: jsx('Select', [
        line('aria-label="Equipe"'),
        line('options={options}', 'group'),
        line(v.multiple ? "defaultValue={['design', 'eng']}" : 'defaultValue="design"', 'multiple'),
        line('placeholder="Escolha a equipe"'),
        flag('multiple', v.multiple),
        flag('filterable', v.filterable),
        flag('creatable', v.creatable),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        raw('collapse', v.collapse, 'minCollapsedNum={1}'),
        raw('max', v.max, 'max={2}'),
        flag('clearable', v.clearable),
        flag('loading', v.loading),
        flag('autoWidth', v.autoWidth),
        flag('borderless', v.borderless),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<SelectProps>()([
    { name: 'options', type: 'Option[] | OptionGroup[]', default: '—', description: 'Opções, soltas ou em grupos.' },
    { name: 'value', type: 'SelectValue', default: '—', description: 'Escolha (ou defaultValue).' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Várias escolhas.' },
    { name: 'filterable', type: 'boolean', default: '—', description: 'Digitar para filtrar.' },
    { name: 'creatable', type: 'boolean', default: 'false', description: 'Cria a opção digitada.' },
    { name: 'onSearch', type: '(filterWords, context) => void', default: '—', description: 'Busca no servidor.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Opções a caminho.' },
    sizeDoc,
    statusDoc,
    { name: 'minCollapsedNum', type: 'number', default: '0', description: 'Resume as etiquetas além desse número.' },
    { name: 'max', type: 'number', default: '0', description: 'Limite de escolhas; 0 é sem limite.' },
    { name: 'keys', type: '{ value?, label?, disabled? }', default: '—', description: 'Nomes dos campos nos seus dados.' },
    { name: 'valueType', type: "'value' | 'object'", default: "'value'", description: 'Devolve o valor ou o item inteiro.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'autoWidth', type: 'boolean', default: 'false', description: 'Largura do conteúdo.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Trocou a escolha.' },
  ]),
}

export default doc
