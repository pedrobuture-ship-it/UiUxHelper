import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Cards, { type CardsProps } from '@cloudscape-design/components/cards'
import Header from '@cloudscape-design/components/header'
import Link from '@cloudscape-design/components/link'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { instances, type Instance } from '../data'
import { NoNavigation } from '../demo'
import { example, on, useStateImport } from '../kit'

const states = { ligada: 'success', parada: 'stopped', erro: 'error' } as const

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<ReadonlyArray<Instance>>([])
  return (
    <NoNavigation>
      <Cards<Instance>
        items={values.empty ? [] : instances.slice(0, 4)}
        trackBy="id"
        cardDefinition={{
          header: (i) => <Link href="#" fontSize="heading-m">{i.name}</Link>,
          sections: [
            { id: 'state', header: 'Estado', content: (i) => <StatusIndicator type={states[i.state]}>{i.state}</StatusIndicator> },
            ...(values.details ? [{ id: 'type', header: 'Tipo', content: (i: Instance) => i.type }] : []),
          ],
        }}
        cardsPerRow={[{ cards: Number(values.perRow) }]}
        selectionType={values.selectionType === 'none' ? undefined : (values.selectionType as CardsProps['selectionType'])}
        selectedItems={selected}
        onSelectionChange={({ detail }) => setSelected(detail.selectedItems)}
        entireCardClickable={values.entireCardClickable === true && values.selectionType !== 'none'}
        header={values.header ? <Header counter="(4)">Instâncias</Header> : undefined}
        loading={values.loading as boolean}
        loadingText="Carregando instâncias"
        empty={
          <Box textAlign="center">
            <Box variant="p">Nenhuma instância.</Box>
            <Button>Criar instância</Button>
          </Box>
        }
        ariaLabels={{ selectionGroupLabel: 'Seleção de instâncias', itemSelectionLabel: (_, i) => `Selecionar ${i.name}`, cardsLabel: 'Instâncias' }}
      />
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('perRow', 'Cartões por linha', 2, [1, 4, 1], { prop: 'cardsPerRow' }),
    choice('selectionType', 'Seleção', 'none', [
      ['none', 'Nenhuma', 'Só leitura.'],
      ['single', 'Um', 'Um cartão.'],
      ['multi', 'Vários', 'Vários cartões.'],
    ]),
    bool('entireCardClickable', 'Cartão inteiro selecionável', false, { hint: 'Vale com seleção ligada.' }),
    bool('header', 'Cabeçalho', true, { prop: 'header' }),
    bool('details', 'Segundo atributo', true, { prop: 'cardDefinition' }),
    bool('loading', 'Carregando'),
    bool('empty', 'Sem itens', false, { prop: 'empty' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma coleção em <b>cartões</b>, quando cada item tem conteúdo variado ou a comparação coluna a coluna importa pouco.
        </>
      }
      sections={[
        {
          title: 'Densidade',
          good: { caption: 'Poucos atributos, na mesma ordem em todos.', node: <Demo values={{ perRow: 2, selectionType: 'none', details: true }} /> },
          bad: { caption: 'Cartões demais por linha espremem o conteúdo.', node: <Demo values={{ perRow: 4, selectionType: 'none', details: true }} /> },
        },
      ]}
      tips={['Ponha o identificador no topo e o estado logo em seguida.', 'Use ícones só para mostrar estado.']}
    />
  ),
  code: (v) => {
    const selection = v.selectionType !== 'none'
    return example({
      imports: ['Cards', ...(v.header ? ['Header'] : [])],
      extraImports: [selection && useStateImport],
      setup: ["const items = [{ id: 'i-001', name: 'web-01', state: 'ligada', type: 'pequena' }]", selection && 'const [selected, setSelected] = useState<typeof items>([])'],
      body: [
        '<Cards',
        '  items={items}',
        '  trackBy="id"',
        '  cardDefinition={{',
        '    header: (i) => i.name,',
        '    sections: [',
        "      { id: 'state', header: 'Estado', content: (i) => i.state },",
        on('details', v.details, "      { id: 'type', header: 'Tipo', content: (i) => i.type },"),
        '    ],',
        '  }}',
        line(`  cardsPerRow={[{ cards: ${v.perRow} }]}`, 'perRow'),
        selection && line(`  selectionType="${v.selectionType}"`, 'selectionType'),
        selection && line('  selectedItems={selected}', 'selectionType'),
        selection && line('  onSelectionChange={({ detail }) => setSelected(detail.selectedItems)}', 'selectionType'),
        on('entireCardClickable', selection && v.entireCardClickable, '  entireCardClickable'),
        on('header', v.header, '  header={<Header>Instâncias</Header>}'),
        on('loading', v.loading, '  loading'),
        on('loading', v.loading, '  loadingText="Carregando"'),
        on('empty', v.empty, '  empty="Nenhuma instância."'),
        '/>',
      ],
    })
  },
  props: propTable<CardsProps<Instance>>()([
    { name: 'items', type: 'ReadonlyArray<T>', default: '[]', description: 'Os itens.' },
    { name: 'cardDefinition', type: '{ header; sections }', default: '—', description: 'O que cada cartão mostra.' },
    { name: 'cardsPerRow', type: 'ReadonlyArray<{ cards; minWidth }>', default: '[]', description: 'Cartões por linha conforme a largura.' },
    { name: 'visibleSections', type: 'ReadonlyArray<string>', default: '—', description: 'Seções à vista.' },
    { name: 'selectionType', type: "'single' | 'multi'", default: '—', description: 'Seleção.' },
    { name: 'selectedItems', type: 'ReadonlyArray<T>', default: '—', description: 'Selecionados.' },
    { name: 'onSelectionChange', type: '({ detail: { selectedItems } }) => void', default: '—', description: 'Mudança na seleção.' },
    { name: 'entireCardClickable', type: 'boolean', default: '—', description: 'Clique em qualquer ponto seleciona.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Cabeçalho.' },
    { name: 'filter', type: 'ReactNode', default: '—', description: 'Busca.' },
    { name: 'pagination', type: 'ReactNode', default: '—', description: 'Paginação.' },
    { name: 'empty', type: 'ReactNode', default: '—', description: 'Sem itens.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Carregando.' },
  ]),
}

export default doc
