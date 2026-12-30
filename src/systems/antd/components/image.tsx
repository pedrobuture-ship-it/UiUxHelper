import { Image, type ImageProps } from 'antd'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { photos } from '../art'
import { example, lines } from '../kit'

const doc: ComponentDoc = {
  controls: [
    range('width', 'Largura (px)', 220, [120, 320, 20]),
    bool('preview', 'Ampliar ao clicar', true),
    bool('group', 'Grupo', false, { prop: 'Image.PreviewGroup', hint: 'A ampliação passa de uma imagem a outra.' }),
    bool('broken', 'Endereço quebrado', false, { prop: 'fallback', hint: 'Mostra a imagem reserva.' }),
    bool('placeholder', 'Marcador de carga', false, { hint: 'Só se percebe com imagens grandes ou rede lenta.' }),
  ],
  Preview: ({ values: v }) => {
    const common: ImageProps = {
      width: Number(v.width),
      preview: v.preview as boolean,
      placeholder: v.placeholder as boolean,
      fallback: v.broken ? photos[2].src : undefined,
    }
    if (v.group) {
      return (
        <div className="row">
          <Image.PreviewGroup preview={v.preview as boolean}>
            {photos.map((p) => (
              <Image key={p.alt} {...common} width={Math.min(Number(v.width), 140)} src={p.src} alt={p.alt} />
            ))}
          </Image.PreviewGroup>
        </div>
      )
    }
    return <Image key={`${v.broken}`} {...common} src={v.broken ? 'data:image/png;base64,quebrada' : photos[0].src} alt={photos[0].alt} />
  },
  Usage: () => (
    <Usage
      intro={<>Exibe uma imagem com <b>ampliação</b>, carregamento progressivo e substituta caso falhe.</>}
      sections={[
        {
          title: 'Texto alternativo',
          good: { caption: 'alt diz o que a imagem mostra.', node: <Image width={120} src={photos[1].src} alt="Entardecer nas colinas" preview={false} /> },
          bad: { caption: 'alt="foto" não informa nada.', node: <Image width={120} src={photos[1].src} alt="foto" preview={false} /> },
        },
      ]}
      tips={['Na ampliação há zoom, giro e espelhamento.', 'Defina largura (e altura) para a página não pular ao carregar.']}
    />
  ),
  code: (v) => {
    const attrs = [
      num('width', v.width),
      !v.preview && { key: 'preview', text: 'preview={false}' },
      flag('placeholder', v.placeholder),
      !!v.broken && { key: 'broken', text: 'fallback="/sem-imagem.png"' },
    ]
    if (v.group) {
      return example({
        imports: ['Image'],
        body: jsx(
          'Image.PreviewGroup',
          [!v.preview && { key: 'preview', text: 'preview={false}' }],
          lines(`<Image width={${Math.min(Number(v.width), 140)}} src="/fotos/1.jpg" alt="Morros" />`, `<Image width={${Math.min(Number(v.width), 140)}} src="/fotos/2.jpg" alt="Entardecer" />`),
        ),
      })
    }
    return example({ imports: ['Image'], body: jsx('Image', [...attrs, line('src="/fotos/1.jpg"'), line('alt="Morros verdes com sol"')]) })
  },
  props: propTable<ImageProps>()([
    { name: 'src', type: 'string', default: '—', description: 'Endereço da imagem.' },
    { name: 'alt', type: 'string', default: '—', description: 'Texto alternativo.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura.' },
    { name: 'height', type: 'number | string', default: '—', description: 'Altura.' },
    { name: 'preview', type: 'boolean | objeto', default: 'true', description: 'Ampliação.' },
    { name: 'fallback', type: 'string', default: '—', description: 'Imagem se a principal falhar.' },
    { name: 'placeholder', type: 'boolean | ReactNode | { progress }', default: '—', description: 'Enquanto carrega.' },
    { name: 'onError', type: '(e) => void', default: '—', description: 'Falha de carga.' },
  ]),
}

export default doc
