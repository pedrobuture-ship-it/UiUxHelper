import Board from '@cloudscape-design/board-components/board'
import type { BoardProps } from '@cloudscape-design/board-components/board'
import BoardItem from '@cloudscape-design/board-components/board-item'
import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import ButtonDropdown from '@cloudscape-design/components/button-dropdown'
import Header from '@cloudscape-design/components/header'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { boardStrings, itemStrings, type Widget } from '../board'
import { example, on, useStateImport } from '../kit'

const widgets = [
  { id: 'fila', data: { title: 'Na fila', text: '42 mensagens' } },
  { id: 'erros', data: { title: 'Erros', text: '0 nas últimas 24 h' } },
  { id: 'consumo', data: { title: 'Consumo', text: '118 por minuto' } },
]

function Demo({ values }: { values: Values }) {
  const initial = (): BoardProps.Item<Widget>[] =>
    widgets.slice(0, Number(values.items)).map((w) => ({ ...w, definition: { defaultColumnSpan: 2, defaultRowSpan: 2 } }))
  const [items, setItems] = useState(initial)
  return (
    <div className="cs-wide">
      <Board
        items={items}
        onItemsChange={({ detail }) => setItems([...detail.items])}
        i18nStrings={boardStrings}
        empty={
          <Box textAlign="center">
            <Box variant="p">Nenhum painel no quadro.</Box>
            <Button onClick={() => setItems(widgets.map((w) => ({ ...w })))}>Adicionar painéis</Button>
          </Box>
        }
        renderItem={(item, actions) => (
          <BoardItem
            header={<Header variant="h2">{item.data.title}</Header>}
            i18nStrings={itemStrings}
            settings={
              values.removable ? (
                <ButtonDropdown variant="icon" ariaLabel={`Opções de ${item.data.title}`} items={[{ id: 'remove', text: 'Remover' }]} onItemClick={() => actions.removeItem()} />
              ) : undefined
            }
          >
            {item.data.text}
          </BoardItem>
        )}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('items', 'Painéis', 3, [0, 3, 1]),
    bool('removable', 'Menu para remover', true, { prop: 'renderItem' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.items)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um quadro que a pessoa <b>reorganiza</b>: arrasta, redimensiona e remove painéis. É o elemento principal de um
          painel configurável.
        </>
      }
      sections={[
        {
          title: 'Onde colocar',
          good: { caption: 'No conteúdo da página, com painéis que resumem.', node: <Demo values={{ items: 2, removable: true }} /> },
          bad: {
            caption: 'Conteúdo fixo dentro do quadro, ou o quadro num painel lateral.',
            node: (
              <div className="cs-field">
                <Demo values={{ items: 1 }} />
              </div>
            ),
          },
        },
      ]}
      tips={['Arraste pela alça no canto do painel; o teclado também move e redimensiona.', 'Guarde a arrumação que a pessoa escolher.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Board', 'BoardItem', 'Header', 'Box', ...(v.removable ? ['ButtonDropdown'] : [])],
      extraImports: [useStateImport, "import type { BoardProps } from '@cloudscape-design/board-components/board'"],
      setup: [
        'type Data = { title: string }',
        'const [items, setItems] = useState<ReadonlyArray<BoardProps.Item<Data>>>([',
        ...widgets.slice(0, Number(v.items)).map((w) => line(`  { id: '${w.id}', data: { title: '${w.data.title}' } },`, 'items')),
        '])',
        'const i18nStrings: BoardProps.I18nStrings<Data> = {',
        "  liveAnnouncementDndStarted: () => 'Movendo.',",
        "  liveAnnouncementDndItemReordered: () => 'Movido.',",
        "  liveAnnouncementDndItemResized: () => 'Redimensionado.',",
        "  liveAnnouncementDndItemInserted: () => 'Inserido.',",
        "  liveAnnouncementDndCommitted: () => 'Confirmado.',",
        "  liveAnnouncementDndDiscarded: () => 'Descartado.',",
        "  liveAnnouncementItemRemoved: () => 'Removido.',",
        "  navigationAriaLabel: 'Quadro',",
        "  navigationItemAriaLabel: (item) => item?.data.title ?? 'Vazio',",
        '}',
      ],
      body: [
        '<Board',
        '  items={items}',
        '  onItemsChange={({ detail }) => setItems(detail.items)}',
        '  i18nStrings={i18nStrings}',
        '  empty={<Box textAlign="center">Nenhum painel no quadro.</Box>}',
        v.removable ? line('  renderItem={(item, actions) => (', 'removable') : '  renderItem={(item) => (',
        '    <BoardItem',
        '      header={<Header variant="h2">{item.data.title}</Header>}',
        "      i18nStrings={{ dragHandleAriaLabel: 'Arrastar', resizeHandleAriaLabel: 'Redimensionar' }}",
        on('removable', v.removable, '      settings={<ButtonDropdown variant="icon" ariaLabel="Opções" items={[{ id: \'remove\', text: \'Remover\' }]} onItemClick={() => actions.removeItem()} />}'),
        '    >',
        '      {item.data.title}',
        '    </BoardItem>',
        '  )}',
        '/>',
      ],
    }),
  props: propTable<BoardProps<Widget>>()([
    { name: 'items', type: 'ReadonlyArray<{ id; data; definition; rowSpan; columnSpan; columnOffset }>', default: '—', description: 'Painéis e suas posições.' },
    { name: 'renderItem', type: '(item, { removeItem }) => JSX.Element', default: '—', description: 'Desenha cada painel com um BoardItem.' },
    { name: 'onItemsChange', type: '({ detail: { items, addedItem, removedItem } }) => void', default: '—', description: 'A pessoa mudou o quadro.' },
    { name: 'i18nStrings', type: 'BoardProps.I18nStrings', default: '—', description: 'Anúncios para leitor de tela.' },
    { name: 'empty', type: 'ReactNode', default: '—', description: 'Quadro sem painéis.' },
  ]),
}

export default doc
