import { ActionMenu, ListView, ListViewItem, MenuItem, Text } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import File from '@react-spectrum/s2/icons/File'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const files = [
  ['relatorio', 'Relatório anual', 'PDF · 2 MB'],
  ['contrato', 'Contrato de aluguel', 'DOCX · 80 KB'],
  ['fotos', 'Fotos do evento', 'ZIP · 140 MB'],
]

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <ListView
      aria-label="Arquivos"
      selectionMode={(v.selectionMode ?? 'none') as 'none'}
      selectionStyle={(v.selectionStyle ?? 'checkbox') as 'checkbox'}
      isQuiet={v.isQuiet as boolean}
      overflowMode={(v.overflowMode ?? 'truncate') as 'truncate'}
      disabledKeys={v.isDisabled ? ['fotos'] : []}
      styles={style({ width: 'full', height: 240 })}
    >
      {files.map(([id, name, detail]) => (
        <ListViewItem key={id} id={id} textValue={name}>
          {v.icons ? <File /> : null}
          <Text>{name}</Text>
          {v.descriptions ? <Text slot="description">{detail}</Text> : null}
          {v.menu ? (
            <ActionMenu>
              <MenuItem>Renomear</MenuItem>
              <MenuItem>Excluir</MenuItem>
            </ActionMenu>
          ) : null}
        </ListViewItem>
      ))}
    </ListView>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('selectionMode', 'Seleção', 'multiple', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiple', 'Várias']]),
    choice('selectionStyle', 'Marca da seleção', 'checkbox', [['checkbox', 'Caixa'], ['highlight', 'Destaque']]),
    choice('overflowMode', 'Texto longo', 'truncate', [['truncate', 'Cortar'], ['wrap', 'Quebrar']]),
    bool('isQuiet', 'Discreta'),
    bool('icons', 'Ícones', true, { prop: false }),
    bool('descriptions', 'Descrições', true, { prop: false }),
    bool('menu', 'Menu em cada item', false, { prop: false }),
    bool('isDisabled', 'Um item desativado', false, { prop: 'disabledKeys' }),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Demo key={String(values.selectionMode)} v={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ListView é uma <b>lista de objetos</b> com nome, detalhe e ações. Para níveis, use <b>TreeView</b>; para comparar colunas, <b>TableView</b>.
        </>
      }
      sections={[
        {
          title: 'Uma linha por objeto',
          good: { caption: 'Nome e um detalhe curto.', node: <Demo v={{ descriptions: true, icons: true }} /> },
          bad: {
            caption: 'Muitos atributos apertados numa descrição pedem uma tabela.',
            node: (
              <ListView aria-label="Pedidos" styles={style({ width: 'full', height: 120 })}>
                <ListViewItem textValue="Pedido 1021">
                  <Text>Pedido 1021</Text>
                  <Text slot="description">05/03 · R$ 420,00 · Pago · Correios · Curitiba · 3 itens</Text>
                </ListViewItem>
              </ListView>
            ),
          },
        },
      ]}
      tips={['Com seleção múltipla, ofereça as ações numa ActionBar.', 'Em cada item, poucas ações; o resto vai para um menu.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.menu ? ['ActionMenu'] : []), 'ListView', 'ListViewItem', ...(v.menu ? ['MenuItem'] : []), 'Text'],
      icons: v.icons ? ['File'] : [],
      body: jsx(
        'ListView',
        [
          line('aria-label="Arquivos"'),
          str('selectionMode', v.selectionMode, 'none'),
          str('selectionStyle', v.selectionStyle, 'checkbox'),
          str('overflowMode', v.overflowMode, 'truncate'),
          flag('isQuiet', v.isQuiet),
          v.isDisabled ? { key: 'isDisabled', text: "disabledKeys={['fotos']}" } : false,
          line("styles={style({ width: 'full', height: 240 })}"),
        ],
        files.flatMap(([id, name, detail]) =>
          jsx('ListViewItem', [line(`id="${id}"`), line(`textValue="${name}"`)], [
            ...(v.icons ? [line('<File />', 'icons')] : []),
            line(`<Text>${name}</Text>`),
            ...(v.descriptions ? [line(`<Text slot="description">${detail}</Text>`, 'descriptions')] : []),
            ...(v.menu ? [line('<ActionMenu><MenuItem>Renomear</MenuItem><MenuItem>Excluir</MenuItem></ActionMenu>', 'menu')] : []),
          ]),
        ),
      ),
    }),
  props: propTable<React.ComponentProps<typeof ListView>>()([
    { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Se dá para selecionar.' },
    { name: 'selectionStyle', type: "'checkbox' | 'highlight'", default: "'checkbox'", description: 'Como marcar a seleção.' },
    { name: 'onSelectionChange', type: '(keys) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'onAction', type: '(key: Key) => void', default: '—', description: 'Chamado ao acionar um item.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem moldura.' },
    { name: 'overflowMode', type: "'truncate' | 'wrap'", default: "'truncate'", description: 'Texto que não cabe.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Itens desativados.' },
    { name: 'loadingState', type: 'LoadingState', default: '—', description: 'Estado de carregamento.' },
    { name: 'renderEmptyState', type: '() => ReactNode', default: '—', description: 'O que mostrar sem itens.' },
    { name: 'renderActionBar', type: '(keys) => ReactElement', default: '—', description: 'ActionBar para os selecionados.' },
  ]),
}

export default doc
