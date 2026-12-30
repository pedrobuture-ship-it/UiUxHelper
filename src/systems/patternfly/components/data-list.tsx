import { useState } from 'react'
import { Button, DataList, DataListAction, DataListCell, DataListCheck, DataListContent, DataListItem, DataListItemCells, DataListItemRow, DataListToggle, type DataListProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

const rows = [
  ['pagamentos', 'API de cobrança e estorno'],
  ['catalogo', 'Produtos, preços e estoque'],
  ['relatorios', 'Geração de PDFs agendados'],
  ['busca', 'Índice de pesquisa'],
]

function Demo({ values, id }: { values: Values; id: string }) {
  const [open, setOpen] = useState<string[]>([])
  const [selected, setSelected] = useState('')
  return (
    <div className="ptf-full">
      <DataList
        aria-label="Serviços"
        isCompact={values.isCompact as boolean}
        isPlain={values.isPlain as boolean}
        selectedDataListItemId={values.selectable ? selected : undefined}
        onSelectDataListItem={values.selectable ? (_, i) => setSelected(i) : undefined}
      >
        {rows.slice(0, Number(values.count ?? 3)).map(([name, description]) => (
          <DataListItem key={name} id={`${id}-${name}`} aria-labelledby={`${id}-${name}-nome`} isExpanded={open.includes(name)}>
            <DataListItemRow>
              {!!values.expandable && (
                <DataListToggle
                  id={`${id}-${name}-abrir`}
                  isExpanded={open.includes(name)}
                  aria-controls={`${id}-${name}-conteudo`}
                  aria-label="Detalhes"
                  onClick={(e) => {
                    e.stopPropagation()
                    setOpen(open.includes(name) ? open.filter((n) => n !== name) : [...open, name])
                  }}
                />
              )}
              {!!values.check && <DataListCheck aria-labelledby={`${id}-${name}-nome`} name={`${id}-${name}`} onClick={(e) => e.stopPropagation()} />}
              <DataListItemCells
                dataListCells={[
                  <DataListCell key="n">
                    <span id={`${id}-${name}-nome`}>
                      <b>{name}</b>
                    </span>
                  </DataListCell>,
                  <DataListCell key="d" width={2}>
                    {description}
                  </DataListCell>,
                ]}
              />
              {!!values.action && (
                <DataListAction aria-labelledby={`${id}-${name}-nome`} id={`${id}-${name}-acao`} aria-label="Ações">
                  <Button variant="secondary" size="sm" onClick={(e) => e.stopPropagation()}>
                    Abrir
                  </Button>
                </DataListAction>
              )}
            </DataListItemRow>
            {!!values.expandable && (
              <DataListContent aria-label="Detalhes" id={`${id}-${name}-conteudo`} isHidden={!open.includes(name)}>
                Três réplicas, sem falhas nas últimas 24 horas.
              </DataListContent>
            )}
          </DataListItem>
        ))}
      </DataList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('count', 'Itens', 3, [1, 4, 1]),
    bool('isCompact', 'Compacta', false, { prop: 'isCompact' }),
    bool('isPlain', 'Sem fundo', false, { prop: 'isPlain' }),
    bool('selectable', 'Selecionar a linha', false, { prop: 'onSelectDataListItem' }),
    bool('check', 'Caixa de seleção', false),
    bool('expandable', 'Itens que abrem', true),
    bool('action', 'Ação na linha', true),
  ],
  Preview: ({ values }) => <Demo values={values} id="pf-dl-preview" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Linhas com <b>conteúdo livre</b>: quando cada item precisa de um arranjo próprio, sem colunas rígidas.
        </>
      }
      sections={[
        {
          title: 'Densidade',
          good: { caption: 'Dados simples: compacta, para caber mais linhas e paginar menos.', node: <Demo values={{ count: 3, isCompact: true }} id="pf-dl-good" /> },
          bad: { caption: 'Muitos indicadores visuais apertados ficam ilegíveis; nesse caso, use o espaçamento padrão.', node: <Demo values={{ count: 3, isCompact: true, check: true, expandable: true, action: true }} id="pf-dl-bad" /> },
        },
      ]}
      tips={['Se precisa ordenar e comparar colunas, use a tabela.', 'Cada item precisa de um nome acessível (aria-labelledby).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DataList', 'DataListItem', 'DataListItemRow', 'DataListItemCells', 'DataListCell', ...(v.expandable ? ['DataListToggle', 'DataListContent'] : []), ...(v.check ? ['DataListCheck'] : []), ...(v.action ? ['DataListAction', 'Button'] : [])],
      extraImports: [(!!v.expandable || !!v.selectable) && useStateImport],
      setup: [...(v.expandable ? [state('open', 'false')] : []), ...(v.selectable ? [state('selected', "''")] : [])],
      body: lines(
        ['<DataList', 'count'],
        '  aria-label="Serviços"',
        !!v.isCompact && ['  isCompact', 'isCompact'],
        !!v.isPlain && ['  isPlain', 'isPlain'],
        !!v.selectable && ['  selectedDataListItemId={selected}', 'selectable'],
        !!v.selectable && '  onSelectDataListItem={(_, id) => setSelected(id)}',
        '>',
        `  <DataListItem id="pagamentos" aria-labelledby="nome"${v.expandable ? ' isExpanded={open}' : ''}>`,
        '    <DataListItemRow>',
        !!v.expandable && ['      <DataListToggle id="abrir" aria-label="Detalhes" aria-controls="detalhes" isExpanded={open} onClick={() => setOpen(!open)} />', 'expandable'],
        !!v.check && ['      <DataListCheck aria-labelledby="nome" name="marcar" />', 'check'],
        '      <DataListItemCells dataListCells={[<DataListCell key="n"><span id="nome">pagamentos</span></DataListCell>, <DataListCell key="d">API de cobrança</DataListCell>]} />',
        !!v.action && ['      <DataListAction aria-labelledby="nome" id="acoes" aria-label="Ações">', 'action'],
        !!v.action && '        <Button variant="secondary" size="sm">Abrir</Button>',
        !!v.action && '      </DataListAction>',
        '    </DataListItemRow>',
        !!v.expandable && ['    <DataListContent id="detalhes" aria-label="Detalhes" isHidden={!open}>Três réplicas.</DataListContent>', 'expandable'],
        '  </DataListItem>',
        '</DataList>',
      ),
    }),
  props: propTable<DataListProps>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da lista (obrigatório).' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Menos altura por linha.' },
    { name: 'isPlain', type: 'boolean', default: 'false', description: 'Sem fundo.' },
    { name: 'selectedDataListItemId', type: 'string', default: '—', description: 'Item marcado.' },
    { name: 'onSelectDataListItem', type: '(event, id) => void', default: '—', description: 'Torna as linhas clicáveis.' },
    { name: 'gridBreakpoint', type: "'none' | 'sm' | 'md' …", default: "'md'", description: 'Largura em que as células ficam lado a lado.' },
    { name: 'wrapModifier', type: "'nowrap' | 'truncate' | 'breakWord'", default: '—', description: 'Quebra do texto das células.' },
  ]),
}

export default doc
