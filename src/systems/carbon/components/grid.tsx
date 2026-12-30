import { Column, Grid, type GridProps } from '@carbon/react'
import { flag, jsx, line, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    range('lg', 'Colunas em telas grandes', 4, [1, 16, 1], { prop: 'lg' }),
    range('count', 'Blocos', 4, [1, 8, 1], { prop: false }),
    bool('condensed', 'Calha de 1px'),
    bool('narrow', 'Calha estreita'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%' }}>
      <Grid condensed={values.condensed as boolean} narrow={values.narrow as boolean}>
        {Array.from({ length: Number(values.count) }, (_, i) => (
          <Column key={i} sm={4} md={4} lg={Number(values.lg)}>
            <div style={{ background: 'var(--cds-layer-02)', padding: '12px 0', marginBlockEnd: 8 }}>{i + 1}</div>
          </Column>
        ))}
      </Grid>
    </div>
  ),
  Usage: () => <Usage intro="A 2x Grid do Carbon: 4 colunas em telas pequenas, 8 nas médias e 16 nas grandes, com calhas de 32px." tips={['Os pontos de quebra olham a largura da tela, não a da janela desta vitrine.', 'Veja a página Layout para o raciocínio.']} />,
  code: (v) => example({ imports: ['Column', 'Grid'], body: jsx('Grid', [flag('condensed', v.condensed), flag('narrow', v.narrow)], [line(`<Column sm={4} md={4} lg={${Number(v.lg)}}>Conteúdo</Column>`, 'lg')]) }),
  props: propTable<GridProps<'div'>>()([
    { name: 'condensed', type: 'boolean', default: 'false', description: 'Calha de 1px.' },
    { name: 'narrow', type: 'boolean', default: 'false', description: 'Conteúdo pendurado na calha.' },
    { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Sem largura máxima.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Elemento renderizado.' },
  ]),
}
export default doc
