import { Grid, GridSpan, type GridProps } from '@astryxdesign/core/Grid'
import { jsx, line, num, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Colunas', 'auto', [['auto', 'Se ajustam', 'Pela largura mínima.'], ['fixed', 'Número fixo']], { prop: 'columns' }),
    range('count', 'Máximo de colunas', 3, [1, 4, 1]),
    choice('gap', 'Espaço', '2', [['0', '0'], ['1', '1'], ['2', '2'], ['4', '4']]),
    bool('span', 'Primeiro ocupa duas', false, { prop: 'GridSpan' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <Grid columns={values.mode === 'fixed' ? Number(values.count) : { minWidth: 120, max: Number(values.count) }} gap={Number(values.gap) as 2}>
        {values.span ? (
          <GridSpan columns={2}>
            <div className="ax-demo">1 (duas)</div>
          </GridSpan>
        ) : (
          <div className="ax-demo">1</div>
        )}
        {[2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="ax-demo">
            {n}
          </div>
        ))}
      </Grid>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Grid organiza itens em <b>linhas e colunas</b>: galerias de cartões e painéis.</>}
      sections={[
        {
          title: 'Que caiba no celular',
          good: { caption: 'Largura mínima: as colunas diminuem sozinhas.', node: <Grid columns={{ minWidth: 80, max: 4 }} gap={1}><div className="ax-demo">A</div><div className="ax-demo">B</div><div className="ax-demo">C</div></Grid> },
          bad: { caption: 'Um número fixo nunca quebra: em tela estreita as colunas ficam finas.', node: <Grid columns={8} gap={1}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <div key={n} className="ax-demo">{n}</div>)}</Grid> },
        },
      ]}
      tips={['Para uma linha ou coluna só, use Stack.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Grid', ...(v.span ? ['GridSpan'] : [])],
      body: jsx(
        'Grid',
        [line(v.mode === 'fixed' ? `columns={${v.count}}` : `columns={{ minWidth: 120, max: ${v.count} }}`, v.mode === 'fixed' ? 'count' : 'mode'), num('gap', v.gap)],
        [line(v.span ? '<GridSpan columns={2}>Um</GridSpan>' : '<div>Um</div>', 'span'), line('<div>Dois</div>'), line('<div>Três</div>')],
      ),
    }),
  props: propTable<GridProps>()([
    { name: 'columns', type: 'number | { minWidth, max?, repeat? }', default: '1', description: 'Fixas ou ajustáveis.' },
    { name: 'gap', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço entre itens.' },
    { name: 'rowGap', type: 'idem', default: '—', description: 'Só entre linhas.' },
    { name: 'columnGap', type: 'idem', default: '—', description: 'Só entre colunas.' },
    { name: 'rowHeight', type: 'number', default: '—', description: 'Altura de cada linha, em px.' },
    { name: 'align', type: "'start' | 'center' | 'end' | 'stretch'", default: '—', description: 'Alinhamento vertical.' },
    { name: 'justify', type: "'start' | 'center' | 'end' | 'stretch'", default: '—', description: 'Alinhamento horizontal.' },
  ]),
}

export default doc
