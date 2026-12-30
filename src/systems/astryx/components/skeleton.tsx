import { Skeleton, type SkeletonProps } from '@astryxdesign/core/Skeleton'
import { jsx, line, propTable } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('shape', 'Forma', 'card', [['card', 'Pessoa com texto'], ['text', 'Parágrafo'], ['block', 'Bloco']], { prop: 'width / height' }),
    choice('radius', 'Cantos', '3', [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['rounded', 'Redondo']]),
    range('count', 'Linhas', 3, [1, 6, 1], { prop: 'index' }),
  ],
  Preview: ({ values }) => {
    const radius = (values.radius === 'rounded' ? 'rounded' : Number(values.radius)) as SkeletonProps['radius']
    const rows = Array.from({ length: Number(values.count) }, (_, i) => i)
    return (
      <div className="ax-narrow" aria-busy="true" style={{ display: 'grid', gap: 10 }}>
        {values.shape === 'block' && <Skeleton height={120} radius={radius} />}
        {values.shape === 'card' && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <Skeleton width={40} height={40} radius="rounded" />
            <Skeleton width={160} height={14} radius={radius} index={1} />
          </div>
        )}
        {values.shape !== 'block' && rows.map((i) => <Skeleton key={i} width={i === rows.length - 1 ? '60%' : '100%'} height={12} radius={radius} index={i} />)}
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Skeleton é o <b>desenho provisório</b> do conteúdo enquanto ele carrega.</>}
      sections={[
        {
          title: 'Parecido com o real',
          good: { caption: 'Mesmo tamanho e posição do que virá.', node: <div style={{ display: 'grid', gap: 6, width: 160 }}><Skeleton height={16} width="70%" /><Skeleton height={12} /><Skeleton height={12} /></div> },
          bad: { caption: 'Sem saber o formato, use Spinner.', node: <div style={{ width: 160 }}><Skeleton height={60} /></div> },
        },
      ]}
      tips={['Marque a região com aria-busy: os esqueletos são invisíveis ao leitor de tela.', 'Demorou demais? Mostre erro ou estado vazio.', 'index escalona a animação.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Skeleton'],
      body: jsx('Skeleton', [
        line(v.shape === 'block' ? 'height={120}' : 'height={12}', 'shape'),
        line(v.radius === 'rounded' ? 'radius="rounded"' : `radius={${v.radius}}`, 'radius'),
        line('index={0}', 'count'),
      ]),
    }),
  props: propTable<SkeletonProps>()([
    { name: 'width', type: 'number | string', default: "'100%'", description: 'Largura.' },
    { name: 'height', type: 'number | string', default: "'100%'", description: 'Altura.' },
    { name: 'radius', type: "'none' | 0…4 | 'rounded'", default: '3', description: 'Cantos.' },
    { name: 'index', type: 'number', default: '0', description: 'Atraso da animação.' },
  ]),
}

export default doc
