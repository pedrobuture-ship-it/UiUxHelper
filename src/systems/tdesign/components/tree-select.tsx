import { TreeSelect, type TreeSelectProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { PLACES, PLACES_CODE } from '../data'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<TreeSelectProps['value']>(v.multiple ? ['curitiba', 'recife'] : 'curitiba')
  return (
    <div className="td-field">
      <TreeSelect
        data={PLACES}
        value={value}
        onChange={(next) => setValue(next)}
        placeholder="Escolha o local"
        multiple={v.multiple as boolean}
        treeProps={{ expandAll: v.expand as boolean, checkStrictly: v.strict as boolean }}
        filterable={v.filterable as boolean}
        minCollapsedNum={v.collapse ? 1 : 0}
        size={v.size as TreeSelectProps['size']}
        status={v.status as Status}
        clearable={v.clearable as boolean}
        borderless={v.borderless as boolean}
        readonly={v.readonly as boolean}
        disabled={v.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('multiple', 'Várias escolhas'),
    bool('expand', 'Tudo aberto', false, { prop: 'treeProps' }),
    bool('strict', 'Pais e filhos separados', false, { prop: 'treeProps' }),
    bool('filterable', 'Busca', false, { prop: 'filterable' }),
    bool('collapse', 'Resumir etiquetas', false, { prop: 'minCollapsedNum' }),
    sizeControl(),
    statusControl(),
    bool('clearable', 'Botão de limpar', true),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.multiple}-${values.expand}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>TreeSelect escolhe itens de uma <b>estrutura em árvore</b>, como pastas, organograma ou regiões.</>}
      sections={[
        {
          title: 'Árvore grande',
          good: { caption: 'Começa fechada: primeiro a região, depois o resto.', node: <div className="td-field"><TreeSelect data={PLACES} placeholder="Local" /></div> },
          bad: { caption: 'Uma lista sem pais e filhos cabe num Select.', node: <div className="td-field"><TreeSelect data={[{ label: 'Pequeno', value: 'p' }, { label: 'Grande', value: 'g' }]} placeholder="Tamanho" /></div> },
        },
      ]}
      tips={['Com várias escolhas, o pai fica parcial quando só parte dos filhos está marcada.', 'Organize do mais amplo ao mais específico.', 'Em árvores grandes, ligue a busca.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TreeSelect'],
      setup: lines(...PLACES_CODE),
      body: jsx('TreeSelect', [
        line('data={options}'),
        line(v.multiple ? "defaultValue={['curitiba']}" : 'defaultValue="curitiba"', 'multiple'),
        line('placeholder="Escolha o local"'),
        flag('multiple', v.multiple),
        raw('expand', v.expand || v.strict, `treeProps={{ ${[v.expand && 'expandAll: true', v.strict && 'checkStrictly: true'].filter(Boolean).join(', ')} }}`),
        flag('filterable', v.filterable),
        raw('collapse', v.collapse, 'minCollapsedNum={1}'),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        flag('clearable', v.clearable),
        flag('borderless', v.borderless),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TreeSelectProps>()([
    { name: 'data', type: 'TreeOptionData[]', default: '[]', description: 'A árvore.' },
    { name: 'value', type: 'TreeValueType', default: '—', description: 'Escolha (ou defaultValue).' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Várias escolhas.' },
    { name: 'treeProps', type: 'TreeProps', default: '—', description: 'Repassado ao Tree: abrir tudo, carregar sob demanda etc.' },
    { name: 'filterable', type: 'boolean', default: 'false', description: 'Busca por texto.' },
    { name: 'keys', type: 'TreeKeysType', default: '—', description: 'Nomes dos campos nos seus dados.' },
    { name: 'minCollapsedNum', type: 'number', default: '0', description: 'Resume as etiquetas.' },
    { name: 'valueType', type: "'value' | 'object'", default: "'value'", description: 'Devolve o valor ou o item.' },
    sizeDoc,
    statusDoc,
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Trocou a escolha.' },
  ]),
}

export default doc
