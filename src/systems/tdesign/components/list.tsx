import { Avatar, Button, List, type ListProps } from 'tdesign-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, sizeControl, sizeDoc } from '../kit'

const { ListItem, ListItemMeta } = List

const PEOPLE = [
  ['Ana Lima', 'Design'],
  ['Bruno Reis', 'Engenharia'],
  ['Carla Souza', 'Produto'],
]

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-full" style={{ maxWidth: 420, margin: '0 auto' }}>
    <List
      size={v.size as ListProps['size']}
      split={v.split as boolean}
      stripe={v.stripe as boolean}
      header={v.header ? 'Equipe' : undefined}
      footer={v.footer ? `${PEOPLE.length} pessoas` : undefined}
      asyncLoading={v.more ? 'load-more' : undefined}
    >
      {PEOPLE.map(([name, area]) => (
        <ListItem
          key={name}
          action={
            v.action ? (
              <Button variant="text" size="small">
                Ver perfil
              </Button>
            ) : undefined
          }
        >
          {v.meta ? <ListItemMeta image={<Avatar>{name[0]}</Avatar>} title={name} description={area} /> : name}
        </ListItem>
      ))}
    </List>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    sizeControl(),
    bool('meta', 'Avatar e descrição', true, { prop: false }),
    bool('action', 'Ação por item', true, { prop: 'action' }),
    bool('split', 'Linhas divisórias', true, { prop: 'split' }),
    bool('stripe', 'Zebrado', false, { prop: 'stripe' }),
    bool('header', 'Cabeçalho', false, { prop: 'header' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    bool('more', 'Carregar mais', false, { prop: 'asyncLoading' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>List apresenta <b>vários itens com a mesma estrutura</b>, um embaixo do outro.</>}
      sections={[
        {
          title: 'Só o necessário em cada item',
          good: { caption: 'Nome, área e uma ação.', node: <div className="td-field"><List split><ListItem action={<Button variant="text" size="small">Abrir</Button>}><ListItemMeta title="Ana Lima" description="Design" /></ListItem></List></div> },
          bad: { caption: 'Ações demais brigam com o conteúdo: recolha num Dropdown.', node: <div className="td-field"><List split><ListItem action={<span>{['Abrir', 'Editar', 'Copiar', 'Mover', 'Excluir'].map((a) => <Button key={a} variant="text" size="small">{a}</Button>)}</span>}>Ana</ListItem></List></div> },
        },
      ]}
      tips={['A diretriz recomenda no máximo 3 ações por item.', 'Muitos campos curtos por item pedem uma tabela.', 'Listas longas: paginação ou carregar mais.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['List', ...(v.meta ? ['Avatar'] : []), ...(v.action ? ['Button'] : [])],
      body: jsx(
        'List',
        [
          str('size', v.size, 'medium'),
          flag('split', v.split),
          flag('stripe', v.stripe),
          !!v.header && line('header="Equipe"', 'header'),
          !!v.footer && line('footer="3 pessoas"', 'footer'),
          !!v.more && line('asyncLoading="load-more"', 'more'),
        ],
        lines(
          [v.action ? '<List.ListItem action={<Button variant="text" size="small">Ver perfil</Button>}>' : '<List.ListItem>', 'action'],
          [v.meta ? '  <List.ListItemMeta image={<Avatar>A</Avatar>} title="Ana Lima" description="Design" />' : '  Ana Lima', 'meta'],
          '</List.ListItem>',
        ),
      ),
    }),
  props: propTable<ListProps>()([
    sizeDoc,
    { name: 'split', type: 'boolean', default: 'false', description: 'Linha entre itens.' },
    { name: 'stripe', type: 'boolean', default: 'false', description: 'Fundo alternado.' },
    { name: 'header', type: 'TNode', default: '—', description: 'Cabeçalho.' },
    { name: 'footer', type: 'TNode', default: '—', description: 'Rodapé.' },
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Ação ao lado ou embaixo.' },
    { name: 'asyncLoading', type: "'loading' | 'load-more' | TNode", default: '—', description: 'Espera no fim da lista.' },
    { name: 'scroll', type: 'TScroll', default: '—', description: 'Rolagem virtual.' },
    { name: 'onLoadMore', type: '(context) => void', default: '—', description: 'Pediu mais itens.' },
    { name: 'onScroll', type: '(context) => void', default: '—', description: 'Rolou.' },
  ]),
}

export default doc
