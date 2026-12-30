import { Cascader, type CascaderProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { PLACES, PLACES_CODE } from '../data'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<CascaderProps['value']>(v.multiple ? ['curitiba', 'recife'] : 'curitiba')
  return (
    <div className="td-field">
      <Cascader
        options={PLACES}
        value={value}
        onChange={(next) => setValue(next)}
        placeholder="Escolha a cidade"
        multiple={v.multiple as boolean}
        checkStrictly={v.strict as boolean}
        showAllLevels={v.levels as boolean}
        trigger={v.trigger as CascaderProps['trigger']}
        filterable={v.filterable as boolean}
        minCollapsedNum={v.collapse ? 1 : 0}
        size={v.size as CascaderProps['size']}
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
    bool('strict', 'Pais e filhos separados', false, { prop: 'checkStrictly' }),
    bool('levels', 'Mostrar o caminho', true, { prop: 'showAllLevels' }),
    choice('trigger', 'Abre o nível com', 'click', [['click', 'Clique'], ['hover', 'Mouse em cima']], { prop: 'trigger' }),
    bool('filterable', 'Busca', false, { prop: 'filterable' }),
    bool('collapse', 'Resumir etiquetas', false, { prop: 'minCollapsedNum' }),
    sizeControl(),
    statusControl(),
    bool('clearable', 'Botão de limpar', true),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.multiple)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Cascader escolhe dentro de <b>dados em níveis</b>, uma coluna por nível, do mais amplo ao mais específico.</>}
      sections={[
        {
          title: 'Hierarquia de verdade',
          good: { caption: 'Região, estado e cidade: cada nível contém o seguinte.', node: <div className="td-field"><Cascader options={PLACES} defaultValue="curitiba" /></div> },
          bad: { caption: 'Uma lista sem níveis não precisa de colunas: use Select.', node: <div className="td-field"><Cascader options={[{ value: 'a', label: 'Azul' }, { value: 'v', label: 'Verde' }]} defaultValue="a" /></div> },
        },
      ]}
      tips={['A diretriz desaconselha passar de 4 níveis.', 'Em árvores grandes, ligue a busca.', 'Cuide para o painel não sair da tela.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Cascader'],
      setup: lines(...PLACES_CODE),
      body: jsx('Cascader', [
        line('options={options}'),
        line(v.multiple ? "defaultValue={['curitiba']}" : 'defaultValue="curitiba"', 'multiple'),
        line('placeholder="Escolha a cidade"'),
        flag('multiple', v.multiple),
        flag('strict', v.strict, 'checkStrictly'),
        raw('levels', !v.levels, 'showAllLevels={false}'),
        str('trigger', v.trigger, 'click'),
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
  props: propTable<CascaderProps>()([
    { name: 'options', type: 'CascaderOption[]', default: '[]', description: 'Árvore de opções, com label, value e children.' },
    { name: 'value', type: 'CascaderValue', default: '[]', description: 'Escolha (ou defaultValue).' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Várias escolhas.' },
    { name: 'checkStrictly', type: 'boolean', default: 'false', description: 'Marcar o pai não marca os filhos.' },
    { name: 'showAllLevels', type: 'boolean', default: 'true', description: 'Mostra o caminho inteiro na caixa.' },
    { name: 'trigger', type: "'click' | 'hover'", default: "'click'", description: 'Como abrir o próximo nível.' },
    { name: 'filterable', type: 'boolean', default: 'false', description: 'Busca por texto.' },
    { name: 'lazy', type: 'boolean', default: 'true', description: 'Desenha os filhos só quando preciso.' },
    { name: 'load', type: '(node) => Promise<CascaderOption[]>', default: '—', description: 'Busca os filhos sob demanda.' },
    { name: 'minCollapsedNum', type: 'number', default: '0', description: 'Resume as etiquetas.' },
    { name: 'valueMode', type: "'onlyLeaf' | 'parentFirst' | 'all'", default: "'onlyLeaf'", description: 'O que vai no valor de várias escolhas.' },
    { name: 'valueType', type: "'single' | 'full'", default: "'single'", description: 'Só o valor final ou o caminho.' },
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
