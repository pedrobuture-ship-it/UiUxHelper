import { BackgroundImage, Card, CardBody, CardTitle, type BackgroundImageProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice } from '../../controls'
import { landscape } from '../../media'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const pattern = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" opacity=".35"><circle cx="340" cy="250" r="150" fill="#876fd4"/><circle cx="240" cy="290" r="90" fill="#0066cc"/></svg>',
)}`

function Demo({ values }: { values: Values }) {
  return (
    // O componente usa `position: fixed`; a caixa com transform o mantém aqui dentro.
    <div className="ptf-box" style={{ transform: 'translateZ(0)', overflow: 'hidden', height: 220, isolation: 'isolate' }}>
      <BackgroundImage src={values.image === 'photo' ? landscape : pattern} />
      {!!values.card && (
        <div style={{ padding: 16, maxWidth: 240 }}>
          <Card>
            <CardTitle>Bem-vindo</CardTitle>
            <CardBody>Entre para continuar.</CardBody>
          </Card>
        </div>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('image', 'Imagem', 'shapes', [['shapes', 'Formas'], ['photo', 'Paisagem']], { prop: 'src' }),
    bool('card', 'Cartão por cima', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma <b>imagem decorativa</b> atrás da página inteira, presa ao canto de baixo, para telas como a de entrada. As imagens daqui foram desenhadas para o site.
        </>
      }
      sections={[
        {
          title: 'Contraste',
          good: { caption: 'Desenho suave; o texto fica num cartão.', node: <Demo values={{ image: 'shapes', card: true }} /> },
          bad: { caption: 'Imagem forte sob texto solto derruba a leitura.', node: <div className="ptf-box" style={{ height: 120, backgroundImage: `url("${landscape}")`, backgroundSize: 'cover', padding: 16, color: '#fff' }}>Entre para continuar.</div> },
        },
      ]}
      tips={['É enfeite: não carregue informação nela.', 'Use imagens que você tem o direito de usar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BackgroundImage'],
      body: jsx('BackgroundImage', [{ text: v.image === 'photo' ? 'src="/paisagem.svg"' : 'src="/formas.svg"', key: 'image' }]),
    }),
  props: propTable<BackgroundImageProps>()([{ name: 'src', type: 'string', default: '—', description: 'Endereço da imagem (obrigatório).' }]),
}

export default doc
