import { Gallery, GalleryItem, type GalleryProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="ptf-full">
      <Gallery key={JSON.stringify(values)} hasGutter={values.hasGutter as boolean} minWidths={{ default: `${values.min ?? 120}px` }}>
        {Array.from({ length: Number(values.count ?? 6) }, (_, i) => (
          <GalleryItem key={i}>
            <Block style={{ minHeight: 60 }}>{i + 1}</Block>
          </GalleryItem>
        ))}
      </Gallery>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('count', 'Itens', 6, [2, 12, 1]),
    range('min', 'Largura mínima em px', 120, [60, 260, 20], { prop: 'minWidths' }),
    bool('hasGutter', 'Espaço entre itens', true, { prop: 'hasGutter' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Grade de itens <b>do mesmo tamanho</b>, que quebram sozinhos conforme a largura, como um catálogo de cartões.
        </>
      }
      sections={[
        {
          title: 'Espaço',
          good: { caption: 'Com calha, cada item se distingue.', node: <Demo values={{ count: 4, min: 80, hasGutter: true }} /> },
          bad: { caption: 'Colados, parecem um bloco só.', node: <Demo values={{ count: 4, min: 80 }} /> },
        },
      ]}
      tips={['Para larguras diferentes por bloco, use Grid.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Gallery', 'GalleryItem'],
      body: lines(
        ['<Gallery', 'min'],
        !!v.hasGutter && ['  hasGutter', 'hasGutter'],
        [`  minWidths={{ default: '${v.min}px' }}`, 'min'],
        '>',
        ...Array.from({ length: Number(v.count) }, (_, i): [string, string] => [`  <GalleryItem>${i + 1}</GalleryItem>`, 'count']),
        '</Gallery>',
      ),
    }),
  props: propTable<GalleryProps>()([
    { name: 'hasGutter', type: 'boolean', default: 'false', description: 'Espaço entre os itens.' },
    { name: 'minWidths', type: '{ default?, sm?, md?… }', default: '—', description: 'Largura mínima de cada item.' },
    { name: 'maxWidths', type: '{ default?, sm?, md?… }', default: '—', description: 'Largura máxima.' },
    { name: 'component', type: 'React.ElementType', default: "'div'", description: 'Elemento usado.' },
  ]),
}

export default doc
