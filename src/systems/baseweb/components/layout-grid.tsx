import { ALIGNMENT, BEHAVIOR, Cell, Grid, type GridProps } from 'baseui/layout-grid'
import { line, propTable } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const box = (text: string, height = 56) => <div style={{ height, display: 'grid', placeItems: 'center', background: 'var(--colorNeutralBackground3)', borderRadius: 4 }}>{text}</div>

const doc: ComponentDoc = {
  controls: [
    range('span', 'Colunas do conteúdo', 8, [1, 11, 1]),
    range('skip', 'Pular colunas', 0, [0, 4, 1]),
    range('gridGutters', 'Vão (px)', 16, [0, 40, 4]),
    choice('align', 'Alinhamento', 'start', [['start', 'Topo'], ['center', 'Meio'], ['end', 'Base']]),
  ],
  Preview: ({ values }) => {
    const span = Number(values.span)
    const rest = Math.max(1, 12 - span - Number(values.skip))
    return (
      <div style={{ width: '100%' }}>
        <Grid behavior={BEHAVIOR.fluid} gridColumns={12} gridMargins={0} gridGutters={Number(values.gridGutters)} align={ALIGNMENT[values.align as keyof typeof ALIGNMENT]}>
          <Cell span={span} skip={Number(values.skip)}>{box(`${span} colunas`, 110)}</Cell>
          <Cell span={rest}>{box(String(rest))}</Cell>
        </Grid>
      </div>
    )
  },
  Usage: () => <Usage intro="A grade da página: 4, 8 ou 12 colunas conforme a largura da tela, com margens e vãos do tema." tips={['span, skip e order aceitam uma lista: [4, 8, 6] vale para telas pequena, média e grande.', 'Aqui fixei 12 colunas, porque a grade segue a largura do navegador e não a da janela.']} />,
  code: (v) =>
    example({
      from: 'layout-grid',
      imports: ['Cell', 'Grid'],
      body: [
        line('<Grid'),
        { key: 'gridGutters', text: `  gridGutters={${v.gridGutters}}` },
        ...(v.align !== 'start' ? [{ key: 'align', text: `  align="${v.align === 'center' ? 'center' : 'flex-end'}"` }] : []),
        line('>'),
        { key: Number(v.skip) ? 'skip' : 'span', text: `  <Cell span={[4, 8, ${v.span}]}${Number(v.skip) ? ` skip={[0, 0, ${v.skip}]}` : ''}>Conteúdo</Cell>` },
        { key: 'span', text: `  <Cell span={[4, 8, ${Math.max(1, 12 - Number(v.span) - Number(v.skip))}]}>Lateral</Cell>` },
        line('</Grid>'),
      ],
    }),
  props: propTable<GridProps>()([
    { name: 'behavior', type: "'fixed' | 'fluid'", default: "'fixed'", description: 'Para na largura máxima ou acompanha a tela.' },
    { name: 'gridColumns', type: 'number ou lista', default: '[4, 8, 12]', description: 'Colunas.' },
    { name: 'gridGutters', type: 'number ou lista', default: '[16, 36, 36]', description: 'Vão entre colunas.' },
    { name: 'gridMargins', type: 'number ou lista', default: '[16, 36, 64]', description: 'Margens laterais.' },
    { name: 'gridMaxWidth', type: 'number', default: '1280', description: 'Largura máxima.' },
    { name: 'align', type: 'ALIGNMENT', default: '—', description: 'Alinhamento vertical.' },
  ]),
}
export default doc
