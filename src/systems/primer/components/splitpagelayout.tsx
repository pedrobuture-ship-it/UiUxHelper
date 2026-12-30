import { NavList, SplitPageLayout, Text } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type PaneProps = ComponentProps<typeof SplitPageLayout.Pane>

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Lado do painel', 'start', [['start', 'Antes'], ['end', 'Depois']], { prop: 'position' }),
    bool('resizable', 'Painel redimensionável'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', minWidth: 0, textAlign: 'left', border: '1px solid var(--borderColor-default)' }}>
      <SplitPageLayout key={String(values.resizable)}>
        <SplitPageLayout.Pane aria-label="Arquivos" width="small" minWidth={140} position={values.position as PaneProps['position']} resizable={values.resizable as boolean} widthStorageKey="primer-demo-split">
          <NavList aria-label="Seções">
            <NavList.Item href="#/primer/splitpagelayout" aria-current="page">Geral</NavList.Item>
            <NavList.Item href="#/primer/splitpagelayout">Acesso</NavList.Item>
          </NavList>
        </SplitPageLayout.Pane>
        <SplitPageLayout.Content>
          <Text>Conteúdo da seção escolhida.</Text>
        </SplitPageLayout.Content>
      </SplitPageLayout>
    </div>
  ),
  Usage: () => <Usage intro="Página dividida: painel colado à borda, com rolagem própria, e o conteúdo ao lado." tips={['Bom para lista e detalhe, filtros e barra lateral.', 'Evite painel colado à direita, que disputa com a barra de rolagem.']} />,
  code: (v) =>
    example({
      imports: ['SplitPageLayout'],
      body: jsx('SplitPageLayout', [], [
        ...jsx('SplitPageLayout.Pane', [str('position', v.position, 'start'), flag('resizable', v.resizable)], [line('Painel')]),
        line('<SplitPageLayout.Content>Conteúdo</SplitPageLayout.Content>'),
      ]),
    }),
  props: propTable<PaneProps>()([
    { name: 'position', type: "'start' | 'end'", default: "'start'", description: 'Lado (em Pane).' },
    { name: 'width', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Largura (em Pane).' },
    { name: 'resizable', type: 'boolean', default: 'false', description: 'Arrastar a largura.' },
    { name: 'sticky', type: 'boolean', default: 'true', description: 'Acompanha a rolagem.' },
  ]),
}
export default doc
