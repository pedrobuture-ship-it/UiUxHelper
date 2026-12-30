import { Button, Card, type CardProps } from 'tdesign-react'
import { MoreIcon } from 'tdesign-icons-react'
import { flag, jsx, line, propTable, raw, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example, icons } from '../kit'

const actions = <Button variant="text" shape="square" icon={<MoreIcon />} aria-label="Mais ações" />

const Demo = ({ values: v }: { values: Values }) => (
  <Card
    title={String(v.title) || undefined}
    subtitle={v.subtitle ? 'Atualizado hoje' : undefined}
    actions={v.actions ? actions : undefined}
    cover={v.cover ? picture() : undefined}
    footer={v.footer ? <Button variant="outline" theme="default">Abrir projeto</Button> : undefined}
    size={v.size as CardProps['size']}
    bordered={v.bordered as boolean}
    headerBordered={v.headerBordered as boolean}
    shadow={v.shadow as boolean}
    hoverShadow={v.hoverShadow as boolean}
    loading={v.loading as boolean}
    style={{ width: 300, maxWidth: '100%' }}
  >
    12 tarefas abertas, 3 para esta semana.
  </Card>
)

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Novo site', { prop: 'title' }),
    bool('subtitle', 'Subtítulo', false, { prop: 'subtitle' }),
    bool('actions', 'Ações no topo', true, { prop: 'actions' }),
    bool('cover', 'Imagem de capa', false, { prop: 'cover' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('bordered', 'Borda', true, { prop: 'bordered' }),
    bool('headerBordered', 'Linha sob o título', false, { prop: 'headerBordered' }),
    bool('shadow', 'Sombra', false, { prop: 'shadow' }),
    bool('hoverShadow', 'Sombra ao passar o mouse', false, { prop: 'hoverShadow' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Card <b>junta informações de um mesmo assunto</b> num bloco, com título, imagem e ações.</>}
      sections={[
        {
          title: 'Cartão ou lista',
          good: { caption: 'Conteúdos variados ganham com a moldura própria.', node: <Card title="Novo site" cover={picture()} style={{ width: 200 }}>Capa, resumo e ações.</Card> },
          bad: { caption: 'Dados iguais e curtos ficam melhores numa lista.', node: <div style={{ display: 'grid', gap: 4 }}>{['Ana', 'Bruno', 'Carla'].map((n) => <Card key={n} size="small" style={{ width: 200 }}>{n}</Card>)}</div> },
        },
      ]}
      tips={['Alinhe os cartões à grade da página.', 'Evite encher a tela de cartões; com muitos, ofereça busca, paginação ou carregamento aos poucos.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.actions || v.footer ? ['Card', 'Button'] : ['Card'],
      extraImports: [icons(!!v.actions && 'MoreIcon')],
      body: jsx(
        'Card',
        [
          str('title', v.title, ''),
          raw('subtitle', v.subtitle, 'subtitle="Atualizado hoje"'),
          raw('actions', v.actions, 'actions={<Button variant="text" shape="square" icon={<MoreIcon />} aria-label="Mais ações" />}'),
          raw('cover', v.cover, 'cover="/imagens/capa.jpg"'),
          raw('footer', v.footer, 'footer={<Button variant="outline" theme="default">Abrir projeto</Button>}'),
          str('size', v.size, 'medium'),
          !v.bordered && line('bordered={false}', 'bordered'),
          flag('headerBordered', v.headerBordered),
          flag('shadow', v.shadow),
          flag('hoverShadow', v.hoverShadow),
          flag('loading', v.loading),
        ],
        [text('children', '12 tarefas abertas, 3 para esta semana.')],
      ),
    }),
  props: propTable<CardProps>()([
    { name: 'title', type: 'TNode', default: '—', description: 'Título.' },
    { name: 'subtitle', type: 'TNode', default: '—', description: 'Segunda linha do topo.' },
    { name: 'avatar', type: 'TNode', default: '—', description: 'Imagem pequena ao lado do título.' },
    { name: 'actions', type: 'TNode', default: '—', description: 'Ações no topo.' },
    { name: 'cover', type: 'TNode', default: '—', description: 'Imagem de capa.' },
    { name: 'footer', type: 'TNode', default: '—', description: 'Rodapé.' },
    { name: 'size', type: "'medium' | 'small'", default: "'medium'", description: 'Respiro interno.' },
    { name: 'theme', type: "'normal' | 'poster1' | 'poster2'", default: "'normal'", description: 'Cartão comum ou de cartaz.' },
    { name: 'bordered', type: 'boolean', default: 'true', description: 'Borda.' },
    { name: 'headerBordered', type: 'boolean', default: 'false', description: 'Linha sob o topo.' },
    { name: 'shadow', type: 'boolean', default: 'false', description: 'Sombra fixa.' },
    { name: 'hoverShadow', type: 'boolean', default: 'false', description: 'Sombra ao passar o mouse.' },
    { name: 'loading', type: 'TNode', default: 'false', description: 'Esqueleto de espera.' },
  ]),
}

export default doc
