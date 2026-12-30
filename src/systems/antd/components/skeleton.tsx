import { Card, Skeleton, Space, type SkeletonProps } from 'antd'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Formato', 'block', [['block', 'Bloco de texto'], ['parts', 'Peças avulsas', 'Avatar, campo e botão.']], { prop: 'componente' }),
    bool('loading', 'Carregando', true),
    bool('active', 'Animado', true),
    bool('avatar', 'Avatar', true),
    bool('title', 'Título', true),
    range('rows', 'Linhas', 3, [0, 6, 1], { prop: 'paragraph.rows' }),
    bool('round', 'Cantos redondos'),
  ],
  Preview: ({ values: v }) => {
    if (v.mode === 'parts') {
      return (
        <Space wrap>
          <Skeleton.Avatar active={v.active as boolean} shape={v.round ? 'circle' : 'square'} />
          <Skeleton.Input active={v.active as boolean} />
          <Skeleton.Button active={v.active as boolean} shape={v.round ? 'round' : 'default'} />
        </Space>
      )
    }
    return (
      <Card className="an-wide">
        <Skeleton
          loading={v.loading as boolean}
          active={v.active as boolean}
          avatar={v.avatar as boolean}
          title={v.title as boolean}
          paragraph={Number(v.rows) ? { rows: Number(v.rows) } : false}
          round={v.round as boolean}
        >
          <Card.Meta title="Padaria Aurora" description="Cliente desde 2024, com 38 pedidos." />
        </Skeleton>
      </Card>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Silhueta do conteúdo enquanto ele carrega <b>pela primeira vez</b>.</>}
      sections={[
        {
          title: 'Parecido com o que vem',
          good: { caption: 'A forma antecipa o conteúdo e a página não pula.', node: <Skeleton avatar paragraph={{ rows: 1 }} /> },
          bad: { caption: 'Para atualizar dados já na tela, Spin ou o loading do componente.', node: <p>Esqueleto a cada atualização</p> },
        },
      ]}
      tips={['Card, Table e Drawer têm sua própria prop loading.', 'Se carrega num instante, não mostre nada.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'parts') {
      return example({
        imports: ['Skeleton', 'Space'],
        body: jsx(
          'Space',
          [],
          [
            ...jsx('Skeleton.Avatar', [flag('active', v.active), { key: 'round', text: `shape="${v.round ? 'circle' : 'square'}"` }]),
            ...jsx('Skeleton.Input', [flag('active', v.active)]),
            ...jsx('Skeleton.Button', [flag('active', v.active), !!v.round && line('shape="round"', 'round')]),
          ],
        ),
      })
    }
    return example({
      imports: ['Skeleton'],
      body: jsx(
        'Skeleton',
        [
          !v.loading && { key: 'loading', text: 'loading={false}' },
          flag('active', v.active),
          flag('avatar', v.avatar),
          !v.title && { key: 'title', text: 'title={false}' },
          line(Number(v.rows) ? `paragraph={{ rows: ${v.rows} }}` : 'paragraph={false}', 'rows'),
          flag('round', v.round),
        ],
        lines('Conteúdo carregado'),
      ),
    })
  },
  props: propTable<SkeletonProps>()([
    { name: 'loading', type: 'boolean', default: '—', description: 'Mostra o esqueleto em vez dos filhos.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Animação.' },
    { name: 'avatar', type: 'boolean | objeto', default: 'false', description: 'Silhueta de avatar.' },
    { name: 'title', type: 'boolean | { width }', default: 'true', description: 'Linha de título.' },
    { name: 'paragraph', type: 'boolean | { rows, width }', default: 'true', description: 'Linhas de texto.' },
    { name: 'round', type: 'boolean', default: 'false', description: 'Cantos redondos.' },
  ]),
}

export default doc
