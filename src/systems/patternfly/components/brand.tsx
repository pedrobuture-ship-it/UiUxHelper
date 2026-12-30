import { Brand, type BrandProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example } from '../kit'

/** Uma marca inventada, só para a demonstração: o site não usa logotipos de empresas. */
const mark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 40"><circle cx="20" cy="20" r="16" fill="#5e40be"/><path d="M11 26 20 10l9 16z" fill="#fff"/><text x="46" y="27" font-family="sans-serif" font-size="20" font-weight="700" fill="#5e40be">Aurora</text></svg>',
)}`

function Demo({ values }: { values: Values }) {
  const width = `${values.width ?? 160}px`
  return <Brand key={width} src={mark} alt={String(values.alt)} widths={{ default: width }} heights={{ default: values.isFixed ? '40px' : 'auto' }} />
}

const doc: ComponentDoc = {
  controls: [
    txt('alt', 'Texto alternativo', 'Aurora', { prop: 'alt' }),
    range('width', 'Largura em px', 160, [60, 320, 10], { prop: 'widths' }),
    bool('isFixed', 'Altura fixa', false, { prop: 'heights' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Exibe a <b>marca do seu produto</b> em tamanhos diferentes conforme a largura da tela. A marca daqui é inventada.
        </>
      }
      sections={[
        {
          title: 'Proporção',
          good: { caption: 'Altura automática mantém o desenho.', node: <Demo values={{ alt: 'Aurora', width: 160 }} /> },
          bad: { caption: 'Caixa muito estreita com altura fixa deixa a marca ilegível.', node: <Demo values={{ alt: 'Aurora', width: 60, isFixed: true }} /> },
        },
      ]}
      tips={['O alt diz o nome do produto, não “logotipo”.', 'Só use marcas que você tem o direito de usar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Brand'],
      body: jsx('Brand', [
        { text: 'src="/marca.svg"' },
        { text: `alt=${attr(v.alt)}`, key: 'alt' },
        { text: `widths={{ default: '${v.width}px' }}`, key: 'width' },
        !!v.isFixed && { text: "heights={{ default: '40px' }}", key: 'isFixed' },
      ]),
    }),
  props: propTable<BrandProps>()([
    { name: 'src', type: 'string', default: '—', description: 'Arquivo da marca.' },
    { name: 'alt', type: 'string', default: '—', description: 'Texto alternativo (obrigatório).' },
    { name: 'widths', type: '{ default?, sm?, md?, lg?, xl?, "2xl"? }', default: '—', description: 'Largura por tamanho de tela.' },
    { name: 'heights', type: '{ default?, sm?, md?… }', default: '—', description: 'Altura por tamanho de tela.' },
  ]),
}

export default doc
