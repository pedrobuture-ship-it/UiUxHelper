import { OverflowList, type OverflowListProps } from '@astryxdesign/core/OverflowList'
import { Token } from '@astryxdesign/core/Token'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const tags = ['Cozinha', 'Jardim', 'Escritório', 'Promoção', 'Artesanal', 'Importado', 'Presente']

const doc: ComponentDoc = {
  controls: [
    range('width', 'Largura do contêiner', 320, [140, 520, 20], { prop: 'style' }),
    range('minVisibleItems', 'Mínimo à vista', 0, [0, 4, 1]),
    range('maxRows', 'Linhas', 1, [1, 3, 1]),
    choice('collapseFrom', 'Esconder', 'end', [['end', 'Do fim'], ['start', 'Do começo']]),
  ],
  Preview: ({ values }) => (
    <div className="ax-box" style={{ width: Number(values.width), maxWidth: '100%', padding: 12 }}>
      <OverflowList
        key={`${values.width}-${values.maxRows}`}
        gap={1}
        minVisibleItems={Number(values.minVisibleItems)}
        maxRows={Number(values.maxRows) > 1 ? Number(values.maxRows) : undefined}
        collapseFrom={values.collapseFrom as OverflowListProps['collapseFrom']}
        overflowRenderer={(hidden) => <Token label={`+${hidden.length}`} />}
      >
        {tags.map((t) => (
          <Token key={t} label={t} />
        ))}
      </OverflowList>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>OverflowList mostra <b>o que cabe numa linha</b> e resume o resto.</>}
      sections={[
        {
          title: 'O que sobrou',
          good: { caption: 'Um menu com os itens escondidos, alcançável pelo teclado.', node: <div>Cozinha · Jardim · [ +5 ▾ ]</div> },
          bad: { caption: 'Só o número, sem jeito de ver quais são.', node: <div>Cozinha · Jardim · +5</div> },
        },
      ]}
      tips={['Se os escondidos importam, faça do contador um menu.', 'Para listas verticais, não serve.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['OverflowList', 'Token'],
      body: jsx(
        'OverflowList',
        [
          line('gap={1}'),
          num('minVisibleItems', v.minVisibleItems, 0),
          num('maxRows', v.maxRows, 1),
          str('collapseFrom', v.collapseFrom, 'end'),
          line('overflowRenderer={(hidden) => <Token label={`+${hidden.length}`} />}'),
        ],
        [line('<Token label="Cozinha" />'), line('<Token label="Jardim" />'), line('<Token label="Escritório" />')],
      ),
    }),
  props: propTable<OverflowListProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um elemento por item.' },
    { name: 'overflowRenderer', type: '(escondidos) => ReactNode', default: '—', description: 'O resumo.' },
    { name: 'onOverflowChange', type: '(escondidos) => void', default: '—', description: 'Avisa o que saiu.' },
    { name: 'gap', type: '0 | 0.5 | … | 10', default: '2', description: 'Espaço.' },
    { name: 'minVisibleItems', type: 'number', default: '0', description: 'Sempre visíveis.' },
    { name: 'maxVisibleItems', type: 'number', default: '—', description: 'Teto.' },
    { name: 'maxRows', type: 'number', default: '—', description: 'Linhas antes de esconder.' },
    { name: 'collapseFrom', type: "'start' | 'end'", default: "'end'", description: 'De que ponta.' },
    { name: 'behavior', type: "'observeSelf' | 'observeParent'", default: "'observeSelf'", description: 'O que medir.' },
  ]),
}

export default doc
