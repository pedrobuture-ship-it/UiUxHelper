import { Badge, Button, type BadgeProps } from 'tdesign-react'
import { NotificationIcon } from 'tdesign-icons-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const COLORS: Record<string, string | undefined> = { error: undefined, brand: 'var(--td-brand-color)', success: 'var(--td-success-color)' }

const bell = (label = 'Avisos') => <Button shape="square" variant="outline" icon={<NotificationIcon />} aria-label={label} />

const Demo = ({ values: v }: { values: Values }) => (
  <Badge
    count={Number(v.count)}
    maxCount={Number(v.maxCount)}
    dot={v.dot as boolean}
    showZero={v.showZero as boolean}
    shape={v.shape as BadgeProps['shape']}
    size={v.size as BadgeProps['size']}
    color={COLORS[String(v.color)]}
  >
    {bell()}
  </Badge>
)

const doc: ComponentDoc = {
  controls: [
    range('count', 'Número', 8, [0, 150, 1], { prop: 'count' }),
    range('maxCount', 'Teto', 99, [9, 99, 10], { prop: 'maxCount' }),
    bool('dot', 'Só o ponto', false, { prop: 'dot' }),
    bool('showZero', 'Mostrar o zero', false, { prop: 'showZero' }),
    choice('shape', 'Forma', 'circle', [['circle', 'Círculo'], ['round', 'Cantos redondos']], { prop: 'shape' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    choice('color', 'Cor', 'error', [['error', 'Vermelho'], ['brand', 'Marca'], ['success', 'Verde']], { prop: 'color' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Badge <b>chama a atenção para algo que pede ação</b>, como mensagens não lidas.</>}
      sections={[
        {
          title: 'Ponto ou número',
          good: { caption: 'Basta saber que há novidade: um ponto.', node: <span style={{ display: 'inline-block' }}><Badge dot>{bell()}</Badge></span> },
          bad: { caption: 'Número gigante: ninguém precisa da contagem exata.', node: <span style={{ display: 'inline-block', margin: '8px 24px 0 0' }}><Badge count={48213} maxCount={100000}>{bell()}</Badge></span> },
        },
      ]}
      tips={['Se a quantidade importa, mostre o número e defina um teto.', 'Em abas, o selo vai no canto superior direito do texto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Badge', 'Button'],
      extraImports: [icons('NotificationIcon')],
      body: jsx(
        'Badge',
        [
          line(`count={${v.count}}`, 'count'),
          raw('maxCount', Number(v.maxCount) !== 99, `maxCount={${v.maxCount}}`),
          flag('dot', v.dot),
          flag('showZero', v.showZero),
          str('shape', v.shape, 'circle'),
          str('size', v.size, 'medium'),
          raw('color', v.color !== 'error', `color="${COLORS[String(v.color)]}"`),
        ],
        [line('<Button shape="square" variant="outline" icon={<NotificationIcon />} aria-label="Avisos" />')],
      ),
    }),
  props: propTable<BadgeProps>()([
    { name: 'count', type: 'TNode', default: '0', description: 'Número ou texto.' },
    { name: 'maxCount', type: 'number', default: '99', description: 'Acima disso aparece "99+".' },
    { name: 'dot', type: 'boolean', default: 'false', description: 'Só um ponto.' },
    { name: 'showZero', type: 'boolean', default: 'false', description: 'Mostra mesmo com zero.' },
    { name: 'shape', type: "'circle' | 'round'", default: "'circle'", description: 'Forma do selo.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'color', type: 'string', default: "''", description: 'Cor de fundo.' },
    { name: 'offset', type: '[x, y]', default: '—', description: 'Ajuste de posição.' },
    { name: 'content', type: 'TNode', default: '—', description: 'Sobre o que o selo aparece (ou filho).' },
  ]),
}

export default doc
