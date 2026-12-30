import { useState } from 'react'
import { PowerSearch, usePowerSearchConfig, type PowerSearchFilter, type PowerSearchProps } from '@astryxdesign/core/PowerSearch'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { orders } from '../data'
import { example, sizes, statusControls, statusLine, statusProp, useStateImport, type Size } from '../kit'

const fields = [
  { key: 'cliente', type: 'string', label: 'Cliente' },
  { key: 'status', type: 'enum', label: 'Situação', enumValues: ['Pago', 'Pendente', 'Cancelado'].map((v) => ({ value: v, label: v })) },
  { key: 'valor', type: 'number', label: 'Valor' },
] as const

function Demo({ values }: { values: Values }) {
  const [filters, setFilters] = useState<ReadonlyArray<PowerSearchFilter>>([])
  const { config, applyFilters } = usePowerSearchConfig(fields, 'pedidos')
  const found = applyFilters(filters, orders)
  return (
    <div className="ax-wide">
      <PowerSearch
        config={config}
        filters={filters}
        onChange={setFilters}
        label="Filtrar pedidos"
        placeholder="Filtrar pedidos…"
        popoverSaveButtonLabel="Aplicar"
        size={values.size as Size}
        resultCount={values.resultCount ? found.length : undefined}
        hasClear={values.hasClear as boolean}
        isReadOnly={values.isReadOnly as boolean}
        isDisabled={values.isDisabled as boolean}
        status={statusProp(values)}
      />
      <ul style={{ marginTop: 12, opacity: 0.8 }}>
        {found.map((o) => (
          <li key={o.id}>
            #{o.id} · {o.cliente} · {o.status} · R$ {o.valor.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    sizes(),
    bool('resultCount', 'Total de resultados', true),
    bool('hasClear', 'Limpar tudo', true),
    bool('isReadOnly', 'Somente leitura'),
    bool('isDisabled', 'Desativado'),
    ...statusControls,
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>PowerSearch monta <b>filtros estruturados</b>: cada etiqueta é um campo, um operador e um valor.</>}
      sections={[
        {
          title: 'Quando vale a pena',
          good: {
            caption: 'Muitos campos combináveis, como numa lista de pedidos.',
            node: <div>Cliente contém “Ana” · Situação é “Pago” · Valor maior que 100</div>,
          },
          bad: { caption: 'Procurar por nome numa lista curta pede só um TextInput de busca.', node: <div>🔎 Buscar contato</div> },
        },
      ]}
      tips={['usePowerSearchConfig cria a configuração e a função que filtra os dados.', 'Comece a digitar o nome de um campo para ver os operadores.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['PowerSearch', 'usePowerSearchConfig'],
      extraImports: [
        useStateImport,
        "import type { PowerSearchFilter } from '@astryxdesign/core/PowerSearch'",
        '',
        'const fields = [',
        "  { key: 'cliente', type: 'string', label: 'Cliente' },",
        "  { key: 'valor', type: 'number', label: 'Valor' },",
        '] as const',
      ],
      setup: ['const [filters, setFilters] = useState<ReadonlyArray<PowerSearchFilter>>([])', "const { config } = usePowerSearchConfig(fields, 'pedidos')", ''],
      body: jsx('PowerSearch', [
        line('config={config}'),
        line('filters={filters}'),
        line('onChange={setFilters}'),
        line('label="Filtrar pedidos"'),
        line('placeholder="Filtrar pedidos…"'),
        line('popoverSaveButtonLabel="Aplicar"'),
        str('size', v.size, 'md'),
        flag('resultCount', v.resultCount, 'resultCount={12}'),
        !v.hasClear && line('hasClear={false}', 'hasClear'),
        flag('isReadOnly', v.isReadOnly),
        flag('isDisabled', v.isDisabled),
        statusLine(v),
      ]),
    }),
  props: propTable<PowerSearchProps>()([
    { name: 'config', type: 'PowerSearchConfig', default: '—', description: 'Campos, operadores e tipos.' },
    { name: 'filters', type: 'PowerSearchFilter[]', default: '—', description: 'Filtros ativos.' },
    { name: 'onChange', type: '(filters, tipo, índice) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'label', type: 'string', default: "'Search'", description: 'Nome do campo.' },
    { name: 'placeholder', type: 'string', default: "'Search…'", description: 'Texto sem filtros.' },
    { name: 'resultCount', type: 'number | string', default: '—', description: 'Total encontrado.' },
    { name: 'popoverSaveButtonLabel', type: 'string', default: "'Apply'", description: 'Botão do editor de filtro.' },
    { name: 'hasClear', type: 'boolean', default: 'true', description: 'Botão de limpar tudo.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Sem edição.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho.' },
  ]),
}

export default doc
