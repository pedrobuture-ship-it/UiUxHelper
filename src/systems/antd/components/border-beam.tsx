import { BorderBeam, Card, theme, type BorderBeamProps } from 'antd'
import { jsx, line, num, propTable } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const { token } = theme.useToken()
  const gradient = [
    { color: token.colorPrimary, percent: 0 },
    { color: token.magenta, percent: 50 },
    { color: token.cyan, percent: 100 },
  ]
  return (
    <div className="an-field">
      <BorderBeam
        key={`${v.color}-${v.count}`}
        color={v.color === 'gradient' ? gradient : v.color === 'primary' ? token.colorPrimary : token.colorSuccess}
        count={Number(v.count)}
        duration={Number(v.duration)}
        lineWidth={Number(v.lineWidth)}
        size={Number(v.size)}
        outset={0}
      >
        <Card title="Plano anual" style={{ position: 'relative' }}>
          Dois meses grátis em relação ao mensal.
        </Card>
      </BorderBeam>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('color', 'Cor', 'primary', [['primary', 'Principal'], ['success', 'Sucesso'], ['gradient', 'Gradiente']]),
    range('count', 'Feixes', 1, [1, 4, 1]),
    range('duration', 'Volta (s)', 6, [2, 12, 1]),
    range('lineWidth', 'Espessura (px)', 2, [1, 4, 1]),
    range('size', 'Comprimento (px)', 100, [40, 180, 10]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um feixe de luz que percorre a borda para <b>chamar atenção</b> para um bloco, sem dar a ele significado de sucesso ou erro.
          Chegou na versão 6.4. Com "reduzir movimento" ligado no sistema, o efeito não aparece.
        </>
      }
      sections={[
        {
          title: 'Um destaque por tela',
          good: { caption: 'O plano recomendado, o bloco principal.', node: <p>Um cartão com feixe</p> },
          bad: { caption: 'Não use no lugar de foco, validação ou situação.', node: <p>Campo com erro indicado só pelo feixe</p> },
        },
      ]}
      tips={['O filho precisa ser um elemento ou repassar ref, e ter position relative.', 'Em caixas que cortam o que passa da borda, outset={0}.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BorderBeam', 'Card'],
      body: jsx(
        'BorderBeam',
        [
          line(
            v.color === 'gradient'
              ? "color={[{ color: '#1677ff', percent: 0 }, { color: '#eb2f96', percent: 100 }]}"
              : `color="${v.color === 'primary' ? '#1677ff' : '#52c41a'}"`,
            'color',
          ),
          num('count', v.count, 1),
          num('duration', v.duration, 6),
          num('lineWidth', v.lineWidth, 1),
          num('size', v.size, 100),
          line('outset={0}'),
        ],
        lines("<Card style={{ position: 'relative' }}>Plano anual</Card>"),
      ),
    }),
  props: propTable<BorderBeamProps>()([
    { name: 'color', type: 'string | { color, percent }[]', default: '—', description: 'Cor ou gradiente.' },
    { name: 'count', type: 'number', default: '1', description: 'Quantos feixes.' },
    { name: 'duration', type: 'number', default: '6', description: 'Segundos por volta.' },
    { name: 'lineWidth', type: 'number | string', default: "'1px'", description: 'Espessura.' },
    { name: 'size', type: 'number | string', default: '100', description: 'Tamanho do trecho visível.' },
    { name: 'outset', type: 'number | string', default: '—', description: 'Quanto sai da borda.' },
    { name: 'items', type: 'objeto[]', default: '—', description: 'Cada feixe com seu ajuste.' },
  ]),
}

export default doc
