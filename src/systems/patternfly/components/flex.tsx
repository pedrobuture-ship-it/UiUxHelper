import { Flex, FlexItem, type FlexProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="ptf-full">
      <Flex
        key={JSON.stringify(values)}
        direction={{ default: (values.direction ?? 'row') as 'row' }}
        justifyContent={{ default: (values.justify ?? 'justifyContentFlexStart') as 'justifyContentFlexStart' }}
        alignItems={{ default: (values.align ?? 'alignItemsStretch') as 'alignItemsStretch' }}
        gap={{ default: (values.gap ?? 'gapMd') as 'gapMd' }}
        flexWrap={{ default: values.nowrap ? 'nowrap' : 'wrap' }}
      >
        {Array.from({ length: Number(values.count ?? 3) }, (_, i) => (
          <FlexItem key={i} flex={values.grow && i === 0 ? { default: 'flex_1' } : undefined}>
            <Block style={{ minHeight: 40 + (i % 3) * 16, minWidth: 80 }}>{i + 1}</Block>
          </FlexItem>
        ))}
      </Flex>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Direção', 'row', [['row', 'Linha'], ['column', 'Coluna']], { prop: 'direction' }),
    choice('justify', 'Distribuição', 'justifyContentFlexStart', [['justifyContentFlexStart', 'Começo'], ['justifyContentCenter', 'Centro'], ['justifyContentFlexEnd', 'Fim'], ['justifyContentSpaceBetween', 'Espalhada']], { prop: 'justifyContent' }),
    choice('align', 'Alinhamento', 'alignItemsStretch', [['alignItemsStretch', 'Esticado'], ['alignItemsFlexStart', 'Começo'], ['alignItemsCenter', 'Centro'], ['alignItemsFlexEnd', 'Fim']], { prop: 'alignItems' }),
    choice('gap', 'Espaço', 'gapMd', [['gapNone', 'Nenhum'], ['gapSm', 'P'], ['gapMd', 'M'], ['gapXl', 'G']], { prop: 'gap' }),
    range('count', 'Itens', 3, [2, 8, 1]),
    bool('grow', 'Primeiro cresce', false, { prop: 'flex' }),
    bool('nowrap', 'Não quebrar linha', false, { prop: 'flexWrap' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Leiaute <b>flexível</b>, baseado no flexbox do CSS, com os espaçamentos e larguras de tela do sistema. Pode ser aninhado.
        </>
      }
      sections={[
        {
          title: 'Flex ou Grid',
          good: { caption: 'Conteúdo de tamanhos variados que precisa quebrar linha.', node: <Demo values={{ count: 5, align: 'alignItemsFlexStart' }} /> },
          bad: { caption: 'Sem quebra, itens demais espremem ou escapam; numa grade rígida, use Grid.', node: <div style={{ width: '100%', overflow: 'hidden' }}><Demo values={{ count: 8, nowrap: true }} /></div> },
        },
      ]}
      tips={['Use os espaçamentos do sistema (gap, spaceItems) em vez de margens soltas.', 'Os ajustes aceitam um valor por largura de tela.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Flex', 'FlexItem'],
      body: lines(
        ['<Flex', 'direction'],
        v.direction !== 'row' && [`  direction={{ default: '${v.direction}' }}`, 'direction'],
        v.justify !== 'justifyContentFlexStart' && [`  justifyContent={{ default: '${v.justify}' }}`, 'justify'],
        v.align !== 'alignItemsStretch' && [`  alignItems={{ default: '${v.align}' }}`, 'align'],
        [`  gap={{ default: '${v.gap}' }}`, 'gap'],
        !!v.nowrap && ["  flexWrap={{ default: 'nowrap' }}", 'nowrap'],
        '>',
        ...Array.from({ length: Number(v.count) }, (_, i): [string, string] => [`  <FlexItem${v.grow && i === 0 ? " flex={{ default: 'flex_1' }}" : ''}>${i + 1}</FlexItem>`, i === 0 ? 'grow' : 'count']),
        '</Flex>',
      ),
    }),
  props: propTable<FlexProps>()([
    { name: 'direction', type: "{ default?: 'row' | 'column' …, md?, lg?… }", default: '—', description: 'Direção.' },
    { name: 'justifyContent', type: '{ default?: justifyContent… }', default: '—', description: 'Distribuição no eixo principal.' },
    { name: 'alignItems', type: '{ default?: alignItems… }', default: '—', description: 'Alinhamento no outro eixo.' },
    { name: 'gap', type: "{ default?: 'gapNone' | 'gapXs' … 'gap4xl' }", default: '—', description: 'Espaço entre itens.' },
    { name: 'spaceItems', type: '{ default?: spaceItems… }', default: '—', description: 'Margem entre itens.' },
    { name: 'flexWrap', type: "{ default?: 'wrap' | 'nowrap' | 'wrapReverse' }", default: "'wrap'", description: 'Quebra de linha.' },
    { name: 'flex', type: "{ default?: 'flexDefault' | 'flexNone' | 'flex_1' … }", default: '—', description: 'Quanto cresce (no Flex ou no FlexItem).' },
  ]),
}

export default doc
