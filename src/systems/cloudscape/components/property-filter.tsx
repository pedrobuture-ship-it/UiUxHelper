import { useCollection } from '@cloudscape-design/collection-hooks'
import PropertyFilter, { type PropertyFilterProps } from '@cloudscape-design/components/property-filter'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Table from '@cloudscape-design/components/table'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { instances, type Instance } from '../data'
import { example, on, opt } from '../kit'

const operators = ['=', '!=', ':', '!:']
const properties: PropertyFilterProps.FilteringProperty[] = [
  { key: 'name', propertyLabel: 'Nome', groupValuesLabel: 'Valores de nome', operators },
  { key: 'state', propertyLabel: 'Estado', groupValuesLabel: 'Valores de estado', operators: ['=', '!='] },
  { key: 'region', propertyLabel: 'Região', groupValuesLabel: 'Valores de região', operators: ['=', '!='] },
]

function Demo({ values }: { values: Values }) {
  const { items, propertyFilterProps, filteredItemsCount } = useCollection(instances, {
    propertyFiltering: {
      filteringProperties: properties,
      defaultQuery: { operation: 'and', tokens: [{ propertyKey: 'state', operator: '=', value: 'ligada' }] },
      empty: 'Nenhuma instância.',
      noMatch: 'Nada combina com o filtro.',
    },
  })
  return (
    <div className="cs-wide">
      <SpaceBetween size="s">
        <PropertyFilter
          {...propertyFilterProps}
          countText={values.count ? `${filteredItemsCount} resultado(s)` : undefined}
          filteringPlaceholder={opt(values.placeholder)}
          filteringAriaLabel="Filtrar instâncias"
          disableFreeTextFiltering={values.noFreeText as boolean}
          hideOperations={!!values.hideOperations && !values.groups}
          disabled={values.disabled as boolean}
          enableTokenGroups={values.groups as boolean}
          expandToViewport
        />
        <Table
          items={items}
          variant="embedded"
          columnDefinitions={[
            { id: 'name', header: 'Nome', cell: (i: Instance) => i.name },
            { id: 'state', header: 'Estado', cell: (i: Instance) => i.state },
            { id: 'region', header: 'Região', cell: (i: Instance) => i.region },
          ]}
        />
      </SpaceBetween>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto do campo', 'Filtrar por nome, estado ou região', { prop: 'filteringPlaceholder' }),
    bool('count', 'Contagem de resultados', true, { prop: 'countText' }),
    bool('noFreeText', 'Sem texto livre', false, { prop: 'disableFreeTextFiltering' }),
    bool('hideOperations', 'Esconder E/OU', false, { prop: 'hideOperations', hint: 'Não vale junto com grupos de condições.' }),
    bool('groups', 'Grupos de condições', false, { prop: 'enableTokenGroups' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Filtra por <b>propriedade, operador e valor</b>, além de texto livre. Vale quando se precisa de mais de duas
          propriedades; com uma ou duas, use filtros de seleção.
        </>
      }
      sections={[
        {
          title: 'Contagem',
          good: { caption: 'Depois de filtrar, diz quantos ficaram.', node: <Demo values={{ count: true }} /> },
          bad: { caption: 'Sem número, não se sabe o efeito do filtro.', node: <Demo values={{}} /> },
        },
      ]}
      tips={['Filtre sempre a coleção inteira, não só a página visível.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['PropertyFilter', 'Table'],
      extraImports: ["import { useCollection } from '@cloudscape-design/collection-hooks'"],
      setup: [
        "const instances = [{ name: 'web-01', state: 'ligada' }, { name: 'fila-01', state: 'parada' }]",
        'const { items, propertyFilterProps, filteredItemsCount } = useCollection(instances, {',
        '  propertyFiltering: {',
        "    filteringProperties: [{ key: 'state', propertyLabel: 'Estado', groupValuesLabel: 'Valores de estado', operators: ['=', '!='] }],",
        '  },',
        '})',
        '',
      ],
      body: [
        '<>',
        '  <PropertyFilter',
        '    {...propertyFilterProps}',
        on('count', v.count, '    countText={`${filteredItemsCount} resultado(s)`}'),
        on('placeholder', v.placeholder, `    filteringPlaceholder={${JSON.stringify(v.placeholder)}}`),
        on('noFreeText', v.noFreeText, '    disableFreeTextFiltering'),
        on('hideOperations', v.hideOperations && !v.groups, '    hideOperations'),
        on('groups', v.groups, '    enableTokenGroups'),
        on('disabled', v.disabled, '    disabled'),
        '  />',
        "  <Table items={items} columnDefinitions={[{ id: 'name', header: 'Nome', cell: (item) => item.name }]} />",
        '</>',
      ],
    }),
  props: propTable<PropertyFilterProps>()([
    { name: 'query', type: '{ tokens; operation; tokenGroups? }', default: '—', description: 'Filtro atual.' },
    { name: 'onChange', type: '({ detail: query }) => void', default: '—', description: 'Mudança no filtro.' },
    { name: 'filteringProperties', type: 'ReadonlyArray<FilteringProperty>', default: '—', description: 'O que se pode filtrar.' },
    { name: 'filteringOptions', type: 'ReadonlyArray<{ propertyKey; value }>', default: '[]', description: 'Valores sugeridos.' },
    { name: 'countText', type: 'string', default: '—', description: 'Resultado da filtragem.' },
    { name: 'disableFreeTextFiltering', type: 'boolean', default: 'false', description: 'Só por propriedades.' },
    { name: 'hideOperations', type: 'boolean', default: 'false', description: 'Sem o seletor E/OU.' },
    { name: 'enableTokenGroups', type: 'boolean', default: 'false', description: 'Condições agrupadas.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
  ]),
}

export default doc
