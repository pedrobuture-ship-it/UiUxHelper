import { Card, Masonry, type MasonryProps } from 'antd'
import { jsx, line, num, propTable, flag } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const heights = [90, 60, 130, 70, 110, 80, 60, 120, 90]

const items = (count: number) => heights.slice(0, count).map((height, i) => ({ key: i, data: height }))

const doc: ComponentDoc = {
  controls: [
    range('columns', 'Colunas', 3, [1, 5, 1]),
    range('gutter', 'Vão (px)', 8, [0, 32, 4]),
    range('count', 'Itens', 7, [2, 9, 1], { prop: 'items' }),
    bool('fresh', 'Observar tamanhos', false, { hint: 'Para itens cuja altura muda depois de desenhados.' }),
  ],
  Preview: ({ values: v }) => (
    <Masonry
      className="an-wide"
      columns={Number(v.columns)}
      gutter={Number(v.gutter)}
      fresh={v.fresh as boolean}
      items={items(Number(v.count))}
      itemRender={({ data, index }) => (
        <Card size="small" style={{ height: data }}>
          Cartão {index + 1}
        </Card>
      )}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Distribui blocos de <b>alturas diferentes</b> em colunas, encaixando cada um no espaço que sobrou.</>}
      sections={[
        {
          title: 'Quando serve',
          good: { caption: 'Galeria ou recados, em que a ordem exata pouco importa.', node: <p>Fotos, anotações, cartões de resumo</p> },
          bad: { caption: 'Passos ou dados em sequência ficam difíceis de seguir.', node: <p>Etapas de um cadastro</p> },
        },
      ]}
      tips={['Em telas pequenas, reduza as colunas com um objeto: columns={{ xs: 1, md: 3 }}.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Card', 'Masonry'],
      setup: [
        line(`const alturas = [${heights.slice(0, Number(v.count)).join(', ')}]`, 'count'),
        ...lines('const items = alturas.map((altura, i) => ({ key: i, data: altura }))', ''),
      ],
      body: jsx('Masonry', [
        num('columns', v.columns, 3),
        num('gutter', v.gutter, 0),
        flag('fresh', v.fresh),
        { text: 'items={items}' },
        { text: 'itemRender={({ data, index }) => <Card style={{ height: data }}>Cartão {index + 1}</Card>}' },
      ]),
    }),
  props: propTable<MasonryProps>()([
    { name: 'columns', type: 'number | { xs, sm, md, lg… }', default: '3', description: 'Número de colunas.' },
    { name: 'gutter', type: 'number | objeto | [h, v]', default: '0', description: 'Espaço entre os itens.' },
    { name: 'items', type: '{ key, data, height, column, children }[]', default: '—', description: 'O que distribuir.' },
    { name: 'itemRender', type: '(item) => ReactNode', default: '—', description: 'Desenha cada item.' },
    { name: 'fresh', type: 'boolean', default: 'false', description: 'Acompanha mudanças de tamanho.' },
    { name: 'onLayoutChange', type: '(ordem) => void', default: '—', description: 'Avisa quando os itens mudam de coluna.' },
  ]),
}

export default doc
