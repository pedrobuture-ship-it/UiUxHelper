import { Mentions, type MentionsProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, lines, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const people = [
  { value: 'ana', label: 'Ana (financeiro)' },
  { value: 'bruno', label: 'Bruno (suporte)' },
  { value: 'carla', label: 'Carla (vendas)' },
]
const tags = [
  { value: 'urgente', label: 'urgente' },
  { value: 'revisar', label: 'revisar' },
]

const doc: ComponentDoc = {
  controls: [
    choice('prefix', 'Gatilho', '@', [['@', '@ pessoas'], ['#', '# etiquetas']]),
    choice('placement', 'Lista', 'bottom', [['bottom', 'Abaixo'], ['top', 'Acima']]),
    bool('autoSize', 'Crescer com o texto', false),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('allowClear', 'Botão de limpar'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <Mentions
      key={`${v.prefix}-${v.autoSize}`}
      className="an-wide"
      aria-label="Comentário"
      placeholder={`Escreva e use ${v.prefix}`}
      prefix={String(v.prefix)}
      options={v.prefix === '@' ? people : tags}
      placement={v.placement as MentionsProps['placement']}
      autoSize={v.autoSize ? { minRows: 2, maxRows: 5 } : false}
      rows={v.autoSize ? undefined : 2}
      size={v.size as Size}
      variant={v.variant as FieldVariant}
      status={(v.status || undefined) as MentionsProps['status']}
      allowClear={v.allowClear as boolean}
      disabled={v.disabled as boolean}
      notFoundContent="Ninguém encontrado"
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Área de texto que oferece uma lista quando se digita um <b>gatilho</b>, como @ para citar pessoas.</>}
      sections={[
        {
          title: 'Para que serve',
          good: { caption: 'Citar alguém no meio de um comentário.', node: <Mentions aria-label="Comentário" placeholder="Pode revisar, @ana?" options={people} /> },
          bad: { caption: 'Para escolher o responsável num formulário, use Select.', node: <Mentions aria-label="Responsável" placeholder="Digite @ e o responsável" options={people} /> },
        },
      ]}
      tips={['Avise no texto de ajuda qual é o gatilho.', 'prefix aceita mais de um: ["@", "#"].']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Mentions'],
      setup: lines(
        v.prefix === '@' ? ["const options = [{ value: 'ana', label: 'Ana' }, { value: 'bruno', label: 'Bruno' }]", 'prefix'] : ["const options = [{ value: 'urgente', label: 'urgente' }]", 'prefix'],
        '',
      ),
      body: jsx('Mentions', [
        line('aria-label="Comentário"'),
        line('options={options}'),
        str('prefix', v.prefix, '@'),
        str('placement', v.placement, 'bottom'),
        !!v.autoSize && { key: 'autoSize', text: 'autoSize={{ minRows: 2, maxRows: 5 }}' },
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('allowClear', v.allowClear),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<MentionsProps>()([
    { name: 'options', type: '{ value, label, disabled }[]', default: '[]', description: 'O que pode ser citado.' },
    { name: 'prefix', type: 'string | string[]', default: "'@'", description: 'O gatilho.' },
    { name: 'split', type: 'string', default: "' '", description: 'Separador antes e depois do nome.' },
    { name: 'placement', type: "'top' | 'bottom'", default: "'bottom'", description: 'Onde a lista abre.' },
    { name: 'autoSize', type: 'boolean | { minRows, maxRows }', default: 'false', description: 'Altura conforme o texto.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Carregando sugestões.' },
    { name: 'onSearch', type: '(texto, prefixo) => void', default: '—', description: 'Digitou depois do gatilho.' },
    { name: 'onSelect', type: '(opção, prefixo) => void', default: '—', description: 'Escolheu alguém.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
