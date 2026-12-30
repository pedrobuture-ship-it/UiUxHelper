import { Descriptions, type DescriptionsProps } from 'tdesign-react'
import { flag, jsx, line, num, propTable, raw, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, sizeControl, sizeDoc } from '../kit'

const ITEMS = [
  { label: 'Pedido', content: '2026-0312' },
  { label: 'Cliente', content: 'Ana Lima' },
  { label: 'Situação', content: 'Enviado' },
  { label: 'Cidade', content: 'Curitiba' },
  { label: 'Observação', content: 'Entregar em horário comercial.', span: 2 },
]

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-full" style={{ overflowX: 'auto' }}>
    <Descriptions
      title={v.title ? 'Dados do pedido' : undefined}
      items={v.column === 2 ? ITEMS : ITEMS.map(({ label, content }) => ({ label, content }))}
      column={Number(v.column)}
      layout={v.layout as DescriptionsProps['layout']}
      itemLayout={v.itemLayout as DescriptionsProps['itemLayout']}
      size={v.size as DescriptionsProps['size']}
      bordered={v.bordered as boolean}
      colon={v.colon as boolean}
      tableLayout="auto"
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    range('column', 'Colunas', 2, [1, 3, 1], { prop: 'column' }),
    choice('layout', 'Itens', 'horizontal', [['horizontal', 'Lado a lado'], ['vertical', 'Empilhados']], { prop: 'layout' }),
    choice('itemLayout', 'Rótulo', 'horizontal', [['horizontal', 'Ao lado'], ['vertical', 'Em cima']], { prop: 'itemLayout' }),
    sizeControl(),
    bool('title', 'Título', true, { prop: 'title' }),
    bool('bordered', 'Com grade', false, { prop: 'bordered' }),
    bool('colon', 'Dois-pontos', false, { prop: 'colon' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Descriptions mostra <b>os dados de um registro</b> em pares de rótulo e valor, só para leitura.</>}
      sections={[
        {
          title: 'Um registro, não vários',
          good: { caption: 'Os campos de um pedido, para ler.', node: <Descriptions items={ITEMS.slice(0, 3)} column={1} /> },
          bad: { caption: 'Vários registros iguais pedem uma tabela.', node: <Descriptions items={['0311', '0312', '0313'].map((n) => ({ label: 'Pedido', content: n }))} column={1} /> },
        },
      ]}
      tips={['Valores longos podem ocupar mais de uma coluna com span.', 'Para editar, use um Form.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Descriptions'],
      setup: lines(
        'const items = [',
        "  { label: 'Pedido', content: '2026-0312' },",
        "  { label: 'Cliente', content: 'Ana Lima' },",
        [v.column === 2 ? "  { label: 'Observação', content: 'Entregar em horário comercial.', span: 2 }," : "  { label: 'Cidade', content: 'Curitiba' },", 'column'],
        ']',
      ),
      body: jsx('Descriptions', [
        line('items={items}'),
        raw('title', v.title, 'title="Dados do pedido"'),
        num('column', v.column, 2),
        str('layout', v.layout, 'horizontal'),
        str('itemLayout', v.itemLayout, 'horizontal'),
        str('size', v.size, 'medium'),
        flag('bordered', v.bordered),
        flag('colon', v.colon),
      ]),
    }),
  props: propTable<DescriptionsProps>()([
    { name: 'items', type: '{ label, content, span? }[]', default: '—', description: 'Os pares.' },
    { name: 'title', type: 'TNode', default: '—', description: 'Título do bloco.' },
    { name: 'column', type: 'number', default: '2', description: 'Pares por linha.' },
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Como os itens se arrumam.' },
    { name: 'itemLayout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Rótulo ao lado ou em cima.' },
    sizeDoc,
    { name: 'bordered', type: 'boolean', default: 'false', description: 'Grade ao redor.' },
    { name: 'colon', type: 'boolean', default: '—', description: 'Dois-pontos no rótulo.' },
    { name: 'tableLayout', type: "'fixed' | 'auto'", default: "'fixed'", description: 'Largura das colunas.' },
  ]),
}

export default doc
