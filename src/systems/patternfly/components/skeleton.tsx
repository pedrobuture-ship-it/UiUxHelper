import { Skeleton, type SkeletonProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const sizes: Record<string, string> = { text: 'Texto', circle: 'Círculo', square: 'Quadrado' }

function Demo({ values }: { values: Values }) {
  const text = values.shape === 'text'
  return (
    <div className="ptf-field">
      <Skeleton
        shape={text ? undefined : (values.shape as SkeletonProps['shape'])}
        width={`${values.width ?? 100}%`}
        height={!text && values.shape !== 'square' && values.shape !== 'circle' ? `${values.height}px` : undefined}
        fontSize={text ? (values.fontSize as SkeletonProps['fontSize']) : undefined}
        screenreaderText="Carregando o conteúdo"
      />
    </div>
  )
}

const Card = () => (
  <div className="ptf-field" style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 12, alignItems: 'center' }}>
    <Skeleton shape="circle" width="48px" />
    <div style={{ display: 'grid', gap: 8 }}>
      <Skeleton width="60%" />
      <Skeleton width="90%" />
    </div>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('shape', 'Forma', 'text', Object.entries(sizes) as [string, string][], { prop: 'shape' }),
    range('width', 'Largura em %', 80, [10, 100, 10], { prop: 'width' }),
    choice('fontSize', 'Tamanho do texto', 'md', [['sm', 'P'], ['md', 'M'], ['xl', 'G'], ['4xl', 'GG']], { prop: 'fontSize', hint: 'Só vale para texto.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O <b>contorno do conteúdo</b> que está por vir, para a página não pular quando ele chegar.
        </>
      }
      sections={[
        {
          title: 'Forma',
          good: { caption: 'Imita a estrutura que vai aparecer: foto e duas linhas.', node: <Card /> },
          bad: { caption: 'Um bloco qualquer não prepara ninguém para o que vem.', node: <div className="ptf-field"><Skeleton height="90px" screenreaderText="Carregando" /></div> },
        },
      ]}
      tips={['Use quando a estrutura da página já é conhecida e há partes carregando em ritmos diferentes.', 'Inclua um texto para leitor de tela uma vez por região.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Skeleton'],
      body: jsx('Skeleton', [
        v.shape !== 'text' && { text: `shape="${v.shape}"`, key: 'shape' },
        { text: `width="${v.width}%"`, key: 'width' },
        v.shape === 'text' && { text: `fontSize="${v.fontSize}"`, key: 'fontSize' },
        { text: 'screenreaderText="Carregando o conteúdo"' },
      ]),
    }),
  props: propTable<SkeletonProps>()([
    { name: 'shape', type: "'circle' | 'square'", default: 'retângulo', description: 'Forma.' },
    { name: 'width', type: 'string', default: '—', description: 'Largura.' },
    { name: 'height', type: 'string', default: '—', description: 'Altura.' },
    { name: 'fontSize', type: "'sm' … '4xl'", default: '—', description: 'Altura de uma linha de texto desse tamanho.' },
    { name: 'screenreaderText', type: 'string', default: '—', description: 'Texto para leitores de tela.' },
  ]),
}

export default doc
