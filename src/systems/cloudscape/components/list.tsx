import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Icon from '@cloudscape-design/components/icon'
import List, { type ListProps } from '@cloudscape-design/components/list'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

const initial = [
  { id: 'pedidos', name: 'pedidos', info: '42 mensagens' },
  { id: 'pagamentos', name: 'pagamentos', info: '7 mensagens' },
  { id: 'avisos', name: 'avisos', info: 'vazia' },
]

function Demo({ values }: { values: Values }) {
  const [items, setItems] = useState<ReadonlyArray<(typeof initial)[number]>>(initial)
  return (
    <div className="cs-field">
      <List
        ariaLabel="Filas"
        items={items}
        sortable={values.sortable as boolean}
        sortDisabled={values.sortDisabled as boolean}
        onSortingChange={({ detail }) => setItems(detail.items)}
        tagOverride={values.ordered ? 'ol' : undefined}
        renderItem={(item) => ({
          id: item.id,
          announcementLabel: item.name,
          content: item.name,
          secondaryContent: values.secondary ? (
            <Box variant="small" color="text-body-secondary">
              {item.info}
            </Box>
          ) : undefined,
          icon: values.icon ? <Icon name="envelope" /> : undefined,
          actions: values.actions ? <Button variant="icon" iconName="remove" ariaLabel={`Remover ${item.name}`} onClick={() => setItems(items.filter((i) => i.id !== item.id))} /> : undefined,
        })}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('secondary', 'Linha de apoio', true, { prop: 'renderItem' }),
    bool('icon', 'Ícone', false, { prop: 'renderItem' }),
    bool('actions', 'Ação por item', false, { prop: 'renderItem' }),
    bool('sortable', 'Reordenável'),
    bool('sortDisabled', 'Ordenação bloqueada', false, { hint: 'Vale com a lista reordenável.' }),
    bool('ordered', 'Lista numerada', false, { prop: 'tagOverride' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Itens ou grupos, <b>um abaixo do outro</b>, com apoio, ícone e ações opcionais; a ordem pode ser mudada arrastando.
        </>
      }
      sections={[
        {
          title: 'Ações',
          good: { caption: 'Uma ação clara por item.', node: <Demo values={{ actions: true, secondary: true }} /> },
          bad: { caption: 'Sem a linha de apoio, nomes curtos não dizem o bastante.', node: <Demo values={{}} /> },
        },
      ]}
      tips={['Use a partir de dois itens.', 'Com várias ações por item, agrupe num Button group.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['List', ...(v.actions ? ['Button'] : []), ...(v.icon ? ['Icon'] : [])],
      extraImports: [!!v.sortable && useStateImport],
      setup: v.sortable
        ? ['const [items, setItems] = useState<ReadonlyArray<{ id: string; info: string }>>([', "  { id: 'pedidos', info: '42 mensagens' },", "  { id: 'pagamentos', info: '7 mensagens' },", '])']
        : ['const items = [', "  { id: 'pedidos', info: '42 mensagens' },", "  { id: 'pagamentos', info: '7 mensagens' },", ']'],
      body: [
        '<List',
        '  ariaLabel="Filas"',
        '  items={items}',
        on('sortable', v.sortable, '  sortable'),
        on('sortDisabled', v.sortable && v.sortDisabled, '  sortDisabled'),
        on('sortable', v.sortable, '  onSortingChange={({ detail }) => setItems(detail.items)}'),
        on('ordered', v.ordered, '  tagOverride="ol"'),
        '  renderItem={(item) => ({',
        '    id: item.id,',
        line('    content: item.id,'),
        on('secondary', v.secondary, '    secondaryContent: item.info,'),
        on('icon', v.icon, '    icon: <Icon name="envelope" />,'),
        on('actions', v.actions, '    actions: <Button variant="icon" iconName="remove" ariaLabel={`Remover ${item.id}`} />,'),
        '  })}',
        '/>',
      ],
    }),
  props: propTable<ListProps>()([
    { name: 'items', type: 'ReadonlyArray<T>', default: '—', description: 'Os itens.' },
    { name: 'renderItem', type: '(item) => { id; content; secondaryContent; icon; actions; announcementLabel }', default: '—', description: 'Como desenhar cada item.' },
    { name: 'sortable', type: 'boolean', default: '—', description: 'Permite reordenar.' },
    { name: 'sortDisabled', type: 'boolean', default: '—', description: 'Alças desativadas.' },
    { name: 'onSortingChange', type: '({ detail: { items } }) => void', default: '—', description: 'Nova ordem.' },
    { name: 'tagOverride', type: "'ol' | 'ul'", default: "'ul'", description: 'Lista numerada ou não.' },
    { name: 'disablePaddings', type: 'boolean', default: '—', description: 'Sem margem externa.' },
    { name: 'disableItemPaddings', type: 'boolean', default: '—', description: 'Sem margem nos itens.' },
  ]),
}

export default doc
