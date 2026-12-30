import { EditOutlined, EllipsisOutlined, ShareAltOutlined } from '@ant-design/icons'
import { Avatar, Button, Card, type CardProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { landscape } from '../art'
import { example, icons, lines } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Filial Centro'),
    choice('variant', 'Contorno', 'outlined', [['outlined', 'Com borda'], ['borderless', 'Sem borda', 'Para fundos cinza, onde o branco já separa.']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('extra', 'Link no topo', true),
    bool('cover', 'Capa'),
    bool('meta', 'Avatar e descrição', false, { prop: 'Card.Meta' }),
    bool('actions', 'Ações no rodapé'),
    bool('hoverable', 'Elevar ao passar o mouse', false, { hint: 'Só quando o cartão inteiro for clicável.' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values: v }) => (
    <Card
      className="an-field"
      title={String(v.title) || undefined}
      variant={v.variant as CardProps['variant']}
      size={v.size as CardProps['size']}
      extra={v.extra ? <Button type="link" size="small">Abrir</Button> : undefined}
      cover={v.cover ? <img src={landscape('#bfdbfe', '#1d4ed8', '#fde047')} alt="Ilustração da filial" /> : undefined}
      actions={v.actions ? [<EditOutlined key="e" aria-label="Editar" />, <ShareAltOutlined key="s" aria-label="Compartilhar" />, <EllipsisOutlined key="m" aria-label="Mais" />] : undefined}
      hoverable={v.hoverable as boolean}
      loading={v.loading as boolean}
    >
      {v.meta ? <Card.Meta avatar={<Avatar>MR</Avatar>} title="Marta Reis" description="Gerente desde 2024" /> : '12 pedidos em aberto e 3 entregas hoje.'}
    </Card>
  ),
  Usage: () => (
    <Usage
      intro={<>Um bloco sobre <b>um assunto</b>, que pode juntar texto, imagem, listas e ações.</>}
      sections={[
        {
          title: 'Um assunto por cartão',
          good: { caption: 'Cada cartão responde a uma pergunta.', node: <Card size="small" title="Saldo">R$ 4.210,00</Card> },
          bad: {
            caption: 'Assuntos sem relação no mesmo bloco.',
            node: (
              <Card size="small" title="Geral">
                Saldo, aniversários e senha do Wi-Fi.
              </Card>
            ),
          },
        },
      ]}
      tips={['Na dúvida, menos bordas: espaço também separa.', 'Enquanto carrega, loading mostra o esqueleto no lugar do conteúdo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Card', ...(v.meta ? ['Avatar'] : []), ...(v.extra ? ['Button'] : [])],
      extraImports: [icons(!!v.actions && 'EditOutlined', !!v.actions && 'EllipsisOutlined', !!v.actions && 'ShareAltOutlined')],
      body: jsx(
        'Card',
        [
          str('title', v.title, ''),
          str('variant', v.variant, 'outlined'),
          str('size', v.size, 'medium'),
          !!v.extra && { key: 'extra', text: 'extra={<Button type="link">Abrir</Button>}' },
          !!v.cover && { key: 'cover', text: 'cover={<img src="/filial.jpg" alt="Fachada da filial" />}' },
          !!v.actions && { key: 'actions', text: "actions={[<EditOutlined key=\"e\" />, <ShareAltOutlined key=\"s\" />, <EllipsisOutlined key=\"m\" />]}" },
          flag('hoverable', v.hoverable),
          flag('loading', v.loading),
          line('style={{ width: 300 }}'),
        ],
        v.meta ? lines(['<Card.Meta avatar={<Avatar>MR</Avatar>} title="Marta Reis" description="Gerente" />', 'meta']) : lines('12 pedidos em aberto.'),
      ),
    }),
  props: propTable<CardProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'extra', type: 'ReactNode', default: '—', description: 'Canto superior direito.' },
    { name: 'cover', type: 'ReactNode', default: '—', description: 'Imagem de capa.' },
    { name: 'actions', type: 'ReactNode[]', default: '—', description: 'Ações do rodapé.' },
    { name: 'variant', type: "'outlined' | 'borderless'", default: "'outlined'", description: 'Contorno.' },
    { name: 'size', type: "'medium' | 'small'", default: "'medium'", description: 'Densidade.' },
    { name: 'hoverable', type: 'boolean', default: 'false', description: 'Sombra ao passar o mouse.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Esqueleto no conteúdo.' },
    { name: 'type', type: "'inner'", default: '—', description: 'Cartão dentro de cartão.' },
    { name: 'tabList', type: '{ key, label }[]', default: '—', description: 'Abas no cabeçalho.' },
  ]),
}

export default doc
