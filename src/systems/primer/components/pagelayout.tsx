import { PageLayout, Text } from '@primer/react'
import type { ComponentProps, ReactNode } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof PageLayout>
type PaneProps = ComponentProps<typeof PageLayout.Pane>

const Block = ({ children, height = 40 }: { children: ReactNode; height?: number }) => (
  <div style={{ display: 'grid', placeItems: 'center', minHeight: height, border: '1px dashed var(--borderColor-accent-emphasis)', borderRadius: 6 }}>
    <Text size="small">{children}</Text>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Painel lateral', 'end', [['start', 'Antes'], ['end', 'Depois']], { prop: 'position' }),
    choice('padding', 'Margem', 'normal', [['none', 'Nenhuma'], ['condensed', 'Pequena'], ['normal', 'Normal']]),
    choice('divider', 'Divisória', 'none', [['none', 'Nenhuma'], ['line', 'Linha']]),
    bool('resizable', 'Painel redimensionável'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', minWidth: 0, textAlign: 'left' }}>
      <PageLayout key={String(values.resizable)} padding={values.padding as Props['padding']}>
        <PageLayout.Header divider={values.divider as 'none' | 'line'}><Block>Header</Block></PageLayout.Header>
        <PageLayout.Content><Block height={110}>Content</Block></PageLayout.Content>
        <PageLayout.Pane
          aria-label="Painel lateral"
          width="small"
          minWidth={120}
          position={values.position as PaneProps['position']}
          divider={values.divider as 'none' | 'line'}
          resizable={values.resizable as boolean}
          widthStorageKey="primer-demo-pane"
        >
          <Block height={110}>Pane</Block>
        </PageLayout.Pane>
        <PageLayout.Footer divider={values.divider as 'none' | 'line'}><Block>Footer</Block></PageLayout.Footer>
      </PageLayout>
    </div>
  ),
  Usage: () => <Usage intro="A estrutura de página com cabeçalho, conteúdo, painel lateral e rodapé. No estreito, tudo empilha." tips={['As faixas seguem a largura da tela do navegador, não a da janela deste site.', 'Para painel colado à borda, com rolagem própria, use SplitPageLayout.']} />,
  code: (v) =>
    example({
      imports: ['PageLayout'],
      body: jsx('PageLayout', [str('padding', v.padding, 'normal')], [
        line('<PageLayout.Header>Header</PageLayout.Header>'),
        line('<PageLayout.Content>Content</PageLayout.Content>'),
        ...jsx('PageLayout.Pane', [str('position', v.position, 'end'), str('divider', v.divider, 'none'), flag('resizable', v.resizable)], [line('Pane')]),
        line('<PageLayout.Footer>Footer</PageLayout.Footer>'),
      ]),
    }),
  props: propTable<Props & PaneProps>()([
    { name: 'padding', type: "'none' | 'condensed' | 'normal'", default: "'normal'", description: 'Margem da página.' },
    { name: 'containerWidth', type: "'full' | 'medium' | 'large' | 'xlarge'", default: "'xlarge'", description: 'Largura máxima.' },
    { name: 'position', type: "'start' | 'end'", default: "'end'", description: 'Lado do painel (em Pane).' },
    { name: 'width', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Largura do painel (em Pane).' },
    { name: 'divider', type: "'none' | 'line'", default: "'none'", description: 'Linha separadora (nas regiões).' },
    { name: 'resizable', type: 'boolean', default: 'false', description: 'Arrastar a largura (em Pane).' },
  ]),
}
export default doc
