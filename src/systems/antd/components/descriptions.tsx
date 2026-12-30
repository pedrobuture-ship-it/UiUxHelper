import { Button, Descriptions, type DescriptionsProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines, plainSizeControl, sizeDoc } from '../kit'

const items: DescriptionsProps['items'] = [
  { key: 'cliente', label: 'Cliente', children: 'Padaria Aurora' },
  { key: 'pedido', label: 'Pedido', children: '2026-014' },
  { key: 'total', label: 'Total', children: 'R$ 1.280,00' },
  { key: 'pagamento', label: 'Pagamento', children: 'Pix' },
  { key: 'endereco', label: 'Endereço', span: 'filled', children: 'Rua das Acácias, 120, Curitiba' },
]

const doc: ComponentDoc = {
  controls: [
    range('column', 'Colunas', 2, [1, 3, 1]),
    bool('bordered', 'Com borda'),
    choice('layout', 'Rótulo', 'horizontal', [['horizontal', 'Ao lado'], ['vertical', 'Em cima']]),
    plainSizeControl('large'),
    bool('colon', 'Dois-pontos', true, { hint: 'Só sem borda.' }),
    bool('title', 'Título', true),
    bool('extra', 'Ação no topo'),
  ],
  Preview: ({ values: v }) => (
    <Descriptions
      className="an-wide"
      column={Number(v.column)}
      bordered={v.bordered as boolean}
      layout={v.layout as DescriptionsProps['layout']}
      size={v.size as DescriptionsProps['size']}
      colon={v.colon as boolean}
      title={v.title ? 'Resumo do pedido' : undefined}
      extra={v.extra ? <Button size="small">Editar</Button> : undefined}
      items={items}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Vários campos <b>só de leitura</b> em pares de rótulo e valor, comum em páginas de detalhe.</>}
      sections={[
        {
          title: 'Ler ou editar',
          good: { caption: 'Dados conferidos num relance.', node: <Descriptions size="small" column={1} items={items!.slice(0, 2)} /> },
          bad: { caption: 'Campos desativados só para exibir dados cansam e têm pouco contraste.', node: <p>Um formulário inteiro cinza</p> },
        },
      ]}
      tips={["Use span: 'filled' para o último item ocupar o resto da linha.", 'column aceita um objeto por corte de tela.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.extra ? ['Button', 'Descriptions'] : ['Descriptions'],
      setup: lines(
        'const items = [',
        "  { key: 'cliente', label: 'Cliente', children: 'Padaria Aurora' },",
        "  { key: 'total', label: 'Total', children: 'R$ 1.280,00' },",
        "  { key: 'endereco', label: 'Endereço', span: 'filled' as const, children: 'Rua das Acácias, 120' },",
        ']',
        '',
      ),
      body: jsx('Descriptions', [
        !!v.title && { key: 'title', text: 'title="Resumo do pedido"' },
        !!v.extra && { key: 'extra', text: 'extra={<Button>Editar</Button>}' },
        num('column', v.column, 3),
        flag('bordered', v.bordered),
        str('layout', v.layout, 'horizontal'),
        str('size', v.size, 'large'),
        !v.colon && { key: 'colon', text: 'colon={false}' },
        line('items={items}'),
      ]),
    }),
  props: propTable<DescriptionsProps>()([
    { name: 'items', type: '{ key, label, children, span }[]', default: '—', description: 'Os pares.' },
    { name: 'column', type: 'number | objeto', default: '3', description: 'Itens por linha.' },
    { name: 'bordered', type: 'boolean', default: 'false', description: 'Formato de tabela.' },
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Posição do rótulo.' },
    { name: 'colon', type: 'boolean', default: 'true', description: 'Dois-pontos.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'extra', type: 'ReactNode', default: '—', description: 'Ação no canto.' },
    { ...sizeDoc, default: "'large'" },
  ]),
}

export default doc
