import { Block } from 'baseui/block'
import { FlexGrid, FlexGridItem, type FlexGridProps } from 'baseui/flex-grid'
import { line, propTable } from '../../code'
import { range, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const gaps = ['scale200', 'scale400', 'scale800', 'scale1200']

const doc: ComponentDoc = {
  controls: [
    range('flexGridColumnCount', 'Colunas', 3, [1, 5, 1]),
    select('flexGridColumnGap', 'Vão horizontal', 'scale400', gaps),
    select('flexGridRowGap', 'Vão vertical', 'scale400', gaps),
    range('count', 'Itens', 6, [1, 10, 1], { prop: 'children' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%' }}>
      <FlexGrid flexGridColumnCount={Number(values.flexGridColumnCount)} flexGridColumnGap={String(values.flexGridColumnGap)} flexGridRowGap={String(values.flexGridRowGap)}>
        {Array.from({ length: Number(values.count) }, (_, i) => (
          <FlexGridItem key={i}>
            <Block backgroundColor="backgroundTertiary" padding="scale500" display="flex" justifyContent="center">{i + 1}</Block>
          </FlexGridItem>
        ))}
      </FlexGrid>
    </div>
  ),
  Usage: () => <Usage intro="Grade de itens iguais, que quebra de linha sozinha. Boa para vitrines de cartões." tips={['O número de colunas aceita uma lista por largura: [1, 2, 4].', 'Para o esqueleto da página, use Layout grid.']} />,
  code: (v) =>
    example({
      from: 'flex-grid',
      imports: ['FlexGrid', 'FlexGridItem'],
      body: [
        line('<FlexGrid'),
        { key: 'flexGridColumnCount', text: `  flexGridColumnCount={${v.flexGridColumnCount}}` },
        { key: 'flexGridColumnGap', text: `  flexGridColumnGap="${v.flexGridColumnGap}"` },
        { key: 'flexGridRowGap', text: `  flexGridRowGap="${v.flexGridRowGap}"` },
        line('>'),
        ...Array.from({ length: Number(v.count) }, (_, i) => ({ key: 'count', text: `  <FlexGridItem>${i + 1}</FlexGridItem>` })),
        line('</FlexGrid>'),
      ],
    }),
  props: propTable<FlexGridProps>()([
    { name: 'flexGridColumnCount', type: 'number ou lista', default: '1', description: 'Colunas.' },
    { name: 'flexGridColumnGap', type: 'escala ou CSS', default: '0', description: 'Vão entre colunas.' },
    { name: 'flexGridRowGap', type: 'escala ou CSS', default: '0', description: 'Vão entre linhas.' },
  ]),
}
export default doc
