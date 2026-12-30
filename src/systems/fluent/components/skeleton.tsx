import { Skeleton, SkeletonItem, type SkeletonProps } from '@fluentui/react-components'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const animations = [
  { value: 'wave', hint: 'Onda, o padrão. A mais suave, melhor com muitos blocos.' },
  { value: 'pulse', hint: 'Pisca devagar.' },
]

const toProps = (v: Values) => ({
  animation: v.animation as SkeletonProps['animation'],
  appearance: v.appearance as SkeletonProps['appearance'],
})

function Profile({ lines, ...props }: SkeletonProps & { lines: number }) {
  return (
    <Skeleton {...props} aria-label="Carregando perfil">
      <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
        <SkeletonItem shape="circle" size={48} />
        <div className="stack" style={{ flex: 1 }}>
          {Array.from({ length: lines }, (_, i) => (
            <SkeletonItem key={i} size={16} />
          ))}
        </div>
      </div>
    </Skeleton>
  )
}

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'animation', label: 'Animação', default: 'wave', options: animations },
    {
      type: 'choice',
      key: 'appearance',
      label: 'Fundo',
      default: 'opaque',
      options: [
        { value: 'opaque', label: 'Opaco', hint: 'O padrão.' },
        { value: 'translucent', label: 'Translúcido', hint: 'Para fundos coloridos ou com imagem.' },
      ],
    },
    { type: 'range', key: 'lines', prop: false, label: 'Linhas de texto', default: 3, min: 1, max: 5, step: 1, hint: 'Imite a estrutura do conteúdo real, sem exagero.' },
  ],

  Preview: ({ values }) => (
    <div className="wide">
      <Profile {...toProps(values)} lines={Number(values.lines)} />
    </div>
  ),
  Sample: ({ option }) => (
    <Skeleton animation={option as SkeletonProps['animation']} aria-label="Exemplo" style={{ width: 70 }}>
      <SkeletonItem size={16} />
    </Skeleton>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Mostra que um trecho está carregando e <b>antecipa a sua forma</b>, sem travar o resto. Se a
          estrutura é desconhecida, use <b>Spinner</b> ou <b>Progress bar</b>.
        </>
      }
      sections={[
        {
          title: 'Forma',
          good: { caption: 'Parece com o que vai aparecer.', node: <Profile lines={2} /> },
          bad: {
            caption: 'Um bloco só não diz nada sobre o conteúdo.',
            node: (
              <Skeleton aria-label="Carregando">
                <SkeletonItem shape="rectangle" size={64} />
              </Skeleton>
            ),
          },
        },
      ]}
      tips={[
        'Para cargas com mais de um segundo; evite em processos longos.',
        'Só o conteúdo dinâmico: menus e barras fixas aparecem normalmente.',
        'Dê um nome acessível e use aria-busy quando forem vários.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Skeleton', 'SkeletonItem'],
      body: jsx(
        'Skeleton',
        [str('animation', v.animation, 'wave'), str('appearance', v.appearance, 'opaque'), { text: 'aria-label="Carregando perfil"' }],
        [
          line('<SkeletonItem shape="circle" size={48} />'),
          ...Array.from({ length: Number(v.lines) }, () => line('<SkeletonItem size={16} />', 'lines')),
        ],
      ),
    }),

  props: propTable<SkeletonProps>()([
    { name: 'animation', type: "'wave' | 'pulse'", default: "'wave'", description: 'Tipo de animação.' },
    { name: 'appearance', type: "'opaque' | 'translucent'", default: "'opaque'", description: 'Fundo dos blocos.' },
    { name: 'width', type: 'number | string', default: "'100%'", description: 'Largura do conjunto.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Blocos SkeletonItem, com shape e size.' },
  ]),
}

export default doc
