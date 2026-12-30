import { useState } from 'react'
import { DragDropSort, Droppable, type DragDropSortProps, type DraggableObject } from '@patternfly/react-drag-drop'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { lines, state, useStateImport } from '../kit'
import { example as base } from '../../code'

const names = ['Construir', 'Testar', 'Publicar', 'Verificar', 'Avisar a equipe']

function Demo({ values }: { values: Values }) {
  const make = () => names.slice(0, Number(values.count ?? 3)).map((n) => ({ id: n, content: n }))
  const [items, setItems] = useState<DraggableObject[]>(make)
  return (
    <div className="ptf-field">
      <DragDropSort items={items} onDrop={(_, next) => setItems(next)} variant="default" overlayProps={{ isCompact: values.compact as boolean }}>
        <Droppable items={items} />
      </DragDropSort>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [range('count', 'Itens', 3, [2, 5, 1]), bool('compact', 'Cópia arrastada compacta', false, { prop: 'overlayProps' })],
  Preview: ({ values }) => <Demo key={String(values.count)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Reordena itens <b>arrastando pela alça</b>, com o mouse, o toque ou o teclado. Vem do pacote <code>@patternfly/react-drag-drop</code>.
        </>
      }
      sections={[
        {
          title: 'A ordem importa?',
          good: { caption: 'Etapas de um fluxo que a pessoa pode reorganizar.', node: <Demo values={{ count: 3 }} /> },
          bad: { caption: 'Se a ordem não muda nada, a alça só confunde; uma lista basta.', node: <ul><li>Uma opção</li><li>Outra opção</li></ul> },
        },
      ]}
      tips={['No teclado: foque a alça, Espaço para pegar, setas para mover, Espaço para soltar.', 'Numa grade de cartões, os demais se reacomodam da esquerda para a direita.']}
    />
  ),
  code: (v) =>
    base({
      from: '@patternfly/react-drag-drop',
      imports: ['DragDropSort', 'Droppable'],
      extraImports: [useStateImport],
      setup: [state('items', `[${names.slice(0, Number(v.count)).map((n) => `{ id: '${n}', content: '${n}' }`).join(', ')}]`)],
      body: lines(
        ['<DragDropSort', 'count'],
        '  items={items}',
        '  onDrop={(_, next) => setItems(next as typeof items)}',
        '  variant="default"',
        !!v.compact && ['  overlayProps={{ isCompact: true }}', 'compact'],
        '>',
        '  <Droppable items={items} />',
        '</DragDropSort>',
      ),
    }),
  props: propTable<DragDropSortProps>()([
    { name: 'items', type: '{ id, content, props? }[]', default: '—', description: 'Itens na ordem atual.' },
    { name: 'onDrop', type: '(event, items, oldIndex, newIndex) => void', default: '—', description: 'Nova ordem.' },
    { name: 'onDrag', type: '(event, oldIndex) => void', default: '—', description: 'Começou a arrastar.' },
    { name: 'variant', type: "'default' | 'DataList' | 'DualListSelectorList'", default: "'default'", description: 'Onde é usado.' },
    { name: 'overlayProps', type: 'object', default: '—', description: 'Props da cópia que segue o cursor.' },
  ]),
}

export default doc
