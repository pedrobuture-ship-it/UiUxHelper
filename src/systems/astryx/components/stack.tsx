import { Stack, StackItem, type StackProps } from '@astryxdesign/core/Stack'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Direção', 'horizontal', [['horizontal', 'Linha'], ['vertical', 'Coluna']]),
    choice('gap', 'Espaço', '2', [['0', '0'], ['1', '1'], ['2', '2'], ['4', '4'], ['8', '8']]),
    choice('justify', 'Distribuição', 'start', [['start', 'Começo'], ['center', 'Centro'], ['end', 'Fim'], ['between', 'Entre']]),
    choice('align', 'Alinhamento', 'center', [['start', 'Começo'], ['center', 'Centro'], ['end', 'Fim'], ['stretch', 'Esticar']]),
    bool('wrap', 'Quebrar linha', false, { prop: 'wrap' }),
    bool('fill', 'Segundo preenche', false, { prop: 'StackItem' }),
  ],
  Preview: ({ values }) => (
    <div className="ax-box">
      <Stack direction={values.direction as StackProps['direction']} gap={Number(values.gap) as 2} justify={values.justify as StackProps['justify']} align={values.align as StackProps['align']} wrap={values.wrap ? 'wrap' : 'nowrap'} height={220} padding={3}>
        <div className="ax-demo" style={{ minWidth: 80 }}>1</div>
        {values.fill ? (
          <StackItem size="fill">
            <div className="ax-demo">2 (preenche)</div>
          </StackItem>
        ) : (
          <div className="ax-demo" style={{ minWidth: 120, minHeight: 40 }}>2</div>
        )}
        <div className="ax-demo" style={{ minWidth: 80 }}>3</div>
      </Stack>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Stack (e os atalhos HStack e VStack) enfileira itens com <b>espaço igual</b>, em linha ou coluna.</>}
      sections={[
        {
          title: 'gap em vez de margem',
          good: { caption: 'O espaço vem da escala, uma vez só.', node: <Stack direction="horizontal" gap={2}><div className="ax-demo">A</div><div className="ax-demo">B</div></Stack> },
          bad: { caption: 'Sem gap, os itens se grudam e cada um ganha uma margem própria.', node: <Stack direction="horizontal"><div className="ax-demo">A</div><div className="ax-demo">B</div></Stack> },
        },
      ]}
      tips={['StackItem size="fill" estica um item.', 'Linhas e colunas juntas pedem Grid.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Stack', ...(v.fill ? ['StackItem'] : [])],
      body: jsx(
        'Stack',
        [str('direction', v.direction, 'vertical'), num('gap', v.gap), str('justify', v.justify, 'start'), str('align', v.align, 'stretch'), flag('wrap', v.wrap, 'wrap="wrap"')],
        [line('<div>1</div>'), line(v.fill ? '<StackItem size="fill">2</StackItem>' : '<div>2</div>', 'fill'), line('<div>3</div>')],
      ),
    }),
  props: propTable<StackProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Itens.' },
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'vertical'", description: 'Linha ou coluna.' },
    { name: 'gap', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço entre itens.' },
    { name: 'justify', type: "'start' | 'center' | 'end' | 'between' | …", default: '—', description: 'No eixo principal.' },
    { name: 'align', type: "'start' | 'center' | 'end' | 'stretch'", default: '—', description: 'No eixo cruzado.' },
    { name: 'wrap', type: "'nowrap' | 'wrap' | 'wrap-reverse'", default: "'nowrap'", description: 'Quebra.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço interno.' },
    { name: 'isScrollable', type: 'boolean', default: 'false', description: 'Rola o excesso.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Elemento HTML.' },
  ]),
}

export default doc
