import { Stack } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Stack>

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Direção', 'horizontal', [['horizontal', 'Linha'], ['vertical', 'Coluna']]),
    choice('gap', 'Espaço', 'normal', [['none', '0'], ['condensed', '8'], ['normal', '16'], ['spacious', '24']]),
    choice('align', 'Alinhamento', 'stretch', [['stretch', 'Esticar'], ['start', 'Início'], ['center', 'Centro'], ['end', 'Fim']]),
    choice('justify', 'Distribuição', 'start', [['start', 'Início'], ['center', 'Centro'], ['end', 'Fim'], ['space-between', 'Espalhar']]),
    choice('wrap', 'Quebra', 'nowrap', [['nowrap', 'Não'], ['wrap', 'Sim']]),
    range('count', 'Itens', 3, [1, 8, 1], { prop: false }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(360px, 100%)', minHeight: 140, border: '1px dashed var(--borderColor-default)', display: 'grid' }}>
      <Stack direction={values.direction as Props['direction']} gap={values.gap as Props['gap']} align={values.align as Props['align']} justify={values.justify as Props['justify']} wrap={values.wrap as Props['wrap']}>
        {Array.from({ length: Number(values.count) }, (_, i) => (
          <div key={i} style={{ padding: `${8 + (i % 3) * 6}px 18px`, background: 'var(--bgColor-accent-muted)', borderRadius: 6 }}>{i + 1}</div>
        ))}
      </Stack>
    </div>
  ),
  Usage: () => <Usage intro="Empilha elementos em linha ou coluna usando os espaçamentos do sistema." tips={['Prefira os valores de gap a margens soltas.', 'direction aceita um valor por faixa de tela.']} />,
  code: (v) =>
    example({
      imports: ['Stack'],
      body: jsx('Stack', [str('direction', v.direction, 'vertical'), str('gap', v.gap), str('align', v.align, 'stretch'), str('justify', v.justify, 'start'), str('wrap', v.wrap, 'nowrap')], Array.from({ length: Number(v.count) }, (_, i) => line(`<div>${i + 1}</div>`, 'count'))),
    }),
  props: propTable<Props>()([
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'vertical'", description: 'Sentido.' },
    { name: 'gap', type: "'none' | 'condensed' | 'normal' | 'spacious' | …", default: '—', description: 'Espaço entre itens.' },
    { name: 'align', type: "'stretch' | 'start' | 'center' | 'end' | 'baseline'", default: "'stretch'", description: 'Eixo transversal.' },
    { name: 'justify', type: "'start' | 'center' | 'end' | 'space-between' | 'space-evenly'", default: "'start'", description: 'Eixo principal.' },
    { name: 'wrap', type: "'wrap' | 'nowrap'", default: "'nowrap'", description: 'Quebra de linha.' },
    { name: 'padding', type: "'none' | 'condensed' | 'normal' | …", default: "'none'", description: 'Margem interna.' },
  ]),
}
export default doc
