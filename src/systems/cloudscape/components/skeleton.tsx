import Skeleton, { type SkeletonProps } from '@cloudscape-design/components/skeleton'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { propTable } from '../../code'
import { range, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const variants: [NonNullable<SkeletonProps['variant']>, string][] = [
  ['dynamic', 'dynamic'],
  ['text-body-s', 'text-body-s'],
  ['text-body-m', 'text-body-m'],
  ['text-heading-m', 'text-heading-m'],
  ['text-heading-xl', 'text-heading-xl'],
  ['text-display-l', 'text-display-l'],
]

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      <SpaceBetween size="xs">
        {Array.from({ length: Number(values.lines) || 1 }, (_, i) => (
          <Skeleton
            key={i}
            variant={values.variant as SkeletonProps['variant']}
            height={values.variant === 'dynamic' ? `${values.height ?? 40}px` : undefined}
            width={`${i ? 70 : Number(values.width) || 100}%`}
          />
        ))}
      </SpaceBetween>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('variant', 'Variante', 'dynamic', variants),
    range('height', 'Altura (px)', 40, [10, 120, 10], { hint: 'Vale na variante dynamic.' }),
    range('width', 'Largura (%)', 100, [30, 100, 10]),
    range('lines', 'Linhas', 3, [1, 5, 1], { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O <b>desenho do conteúdo</b> que ainda está carregando, para a página não pular quando ele chega.
        </>
      }
      sections={[
        {
          title: 'Forma',
          good: { caption: 'Imita a estrutura esperada: título e linhas.', node: <Demo values={{ variant: 'text-body-m', lines: 3 }} /> },
          bad: { caption: 'Um bloco enorme não lembra o que vem.', node: <Demo values={{ variant: 'dynamic', height: 120, lines: 1 }} /> },
        },
      ]}
      tips={['Use quando o conteúdo aparece em seguida; para ações, prefira Spinner.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Skeleton'],
      body: [
        '<div>',
        ...Array.from({ length: Number(v.lines) }, (_, i) => ({
          key: 'lines',
          text: `  <Skeleton${v.variant !== 'dynamic' ? ` variant="${v.variant}"` : ` height="${v.height}px"`} width="${i ? 70 : v.width}%" />`,
        })),
        '</div>',
      ],
    }),
  props: propTable<SkeletonProps>()([
    { name: 'variant', type: "'dynamic' | 'text-body-s' | 'text-body-m' | 'text-heading-…' | 'text-display-l'", default: "'dynamic'", description: 'Altura de um texto, ou livre.' },
    { name: 'height', type: 'string', default: '—', description: 'Altura, em CSS.' },
    { name: 'width', type: 'string', default: '—', description: 'Largura, em CSS.' },
    { name: 'display', type: "'block' | 'inline' | 'inline-block'", default: "'block'", description: 'Modo de exibição.' },
    { name: 'tagOverride', type: 'string', default: "'div'", description: 'Marcação HTML.' },
  ]),
}

export default doc
