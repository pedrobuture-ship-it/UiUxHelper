import BoardItem from '@cloudscape-design/board-components/board-item'
import ItemsPalette, { type ItemsPaletteProps } from '@cloudscape-design/board-components/items-palette'
import Header from '@cloudscape-design/components/header'
import { line, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { itemStrings, type Widget } from '../board'
import { example, on } from '../kit'

const widgets = [
  { id: 'fila', data: { title: 'Na fila', text: 'Mensagens aguardando.' } },
  { id: 'erros', data: { title: 'Erros', text: 'Falhas das últimas 24 h.' } },
  { id: 'consumo', data: { title: 'Consumo', text: 'Mensagens por minuto.' } },
]

const strings: ItemsPaletteProps.I18nStrings<Widget> = {
  liveAnnouncementDndStarted: 'Inserindo.',
  liveAnnouncementDndDiscarded: 'Inserção cancelada.',
  navigationAriaLabel: 'Paleta de painéis',
  navigationItemAriaLabel: (item) => item.data.title,
}

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      <ItemsPalette<Widget>
        items={widgets.slice(0, Number(values.items)).map((w) => ({ ...w, definition: { defaultColumnSpan: 2, defaultRowSpan: 2 } }))}
        i18nStrings={strings}
        renderItem={(item, { showPreview }) => (
          <BoardItem header={<Header variant="h3">{item.data.title}</Header>} i18nStrings={itemStrings}>
            {showPreview ? 'Prévia do painel.' : values.description ? item.data.text : null}
          </BoardItem>
        )}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('items', 'Painéis disponíveis', 3, [1, 3, 1]),
    bool('description', 'Descrição em cada um', true, { prop: 'renderItem' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A lista de painéis que ainda podem ser <b>adicionados ao quadro</b>, arrastando. Fica num Split panel discreto, ao
          lado do Board.
        </>
      }
      sections={[
        {
          title: 'Descrição',
          good: { caption: 'Diz o que cada painel mostra.', node: <Demo values={{ items: 2, description: true }} /> },
          bad: { caption: 'Só o título pode não bastar para escolher.', node: <Demo values={{ items: 2 }} /> },
        },
      ]}
      tips={['Ofereça só o que ainda não está no quadro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ItemsPalette', 'BoardItem', 'Header'],
      setup: ['const items = [', ...widgets.slice(0, Number(v.items)).map((w) => line(`  { id: '${w.id}', data: { title: '${w.data.title}', text: '${w.data.text}' } },`, 'items')), ']'],
      body: [
        '<ItemsPalette',
        '  items={items}',
        "  i18nStrings={{ liveAnnouncementDndStarted: 'Inserindo.', liveAnnouncementDndDiscarded: 'Cancelado.', navigationAriaLabel: 'Paleta', navigationItemAriaLabel: (item) => item.data.title }}",
        '  renderItem={(item) => (',
        "    <BoardItem header={<Header variant=\"h3\">{item.data.title}</Header>} i18nStrings={{ dragHandleAriaLabel: 'Arrastar', resizeHandleAriaLabel: 'Redimensionar' }}>",
        on('description', v.description, '      {item.data.text}'),
        '    </BoardItem>',
        '  )}',
        '/>',
      ],
    }),
  props: propTable<ItemsPaletteProps<Widget>>()([
    { name: 'items', type: 'ReadonlyArray<{ id; data; definition }>', default: '—', description: 'Painéis disponíveis.' },
    { name: 'renderItem', type: '(item, { showPreview }) => JSX.Element', default: '—', description: 'Desenha cada um com um BoardItem.' },
    { name: 'i18nStrings', type: 'ItemsPaletteProps.I18nStrings', default: '—', description: 'Anúncios para leitor de tela.' },
  ]),
}

export default doc
