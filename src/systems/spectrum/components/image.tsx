import { Image, type ImageProps } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

// O macro style() é resolvido na compilação: cada opção precisa estar escrita.
const shapes = {
  default: style({ width: 240, height: 160, objectFit: 'cover', borderRadius: 'default' }),
  lg: style({ width: 240, height: 160, objectFit: 'cover', borderRadius: 'lg' }),
  full: style({ width: 160, height: 160, objectFit: 'cover', borderRadius: 'full' }),
}

const doc: ComponentDoc = {
  controls: [
    choice('shape', 'Cantos', 'default', [['default', 'Padrão'], ['lg', 'Grandes'], ['full', 'Círculo']], { prop: 'styles' }),
    txt('alt', 'Texto alternativo', 'Morro e sol ao amanhecer'),
    bool('broken', 'Endereço com erro', false, { prop: 'renderError' }),
  ],
  Preview: ({ values }) => (
    <Image
      key={String(values.broken)}
      src={values.broken ? 'data:image/png;base64,AAAA' : art(0)}
      alt={String(values.alt)}
      styles={shapes[values.shape as keyof typeof shapes]}
      renderError={() => <div className={shapes.default}>Não foi possível carregar.</div>}
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Image é a imagem do Spectrum: reserva o espaço, <b>aparece suavemente</b> quando carrega e sabe mostrar erro.
        </>
      }
      sections={[
        {
          title: 'Texto alternativo',
          good: { caption: 'Descreve o que importa na imagem.', node: <Image src={art(2)} alt="Plantação ao entardecer" styles={shapes.default} /> },
          bad: { caption: '"Imagem" não descreve nada.', node: <Image src={art(2)} alt="imagem" styles={shapes.default} /> },
        },
      ]}
      tips={['Imagem de enfeite leva alt vazio.', 'Defina largura e altura para a página não pular.']}
    />
  ),
  code: (v) => {
    const radius = String(v.shape)
    const size = radius === 'full' ? 'width: 160, height: 160' : 'width: 240, height: 160'
    return example({
      imports: ['Image'],
      body: jsx('Image', [
        line('src="/fotos/morro.jpg"'),
        v.alt ? str('alt', v.alt) : line('alt=""', 'alt'),
        { key: 'shape', text: `styles={style({ ${size}, objectFit: 'cover', borderRadius: '${radius}' })}` },
        line('renderError={() => <div>Não foi possível carregar.</div>}'),
      ]),
    })
  },
  props: propTable<ImageProps>()([
    { name: 'src', type: 'string | ImageSource[]', default: '—', description: 'Endereço, ou opções por formato e tamanho.' },
    { name: 'alt', type: 'string', default: '—', description: 'Descrição; vazio se for enfeite.' },
    { name: 'styles', type: 'StyleString', default: '—', description: 'Estilo gerado por style().' },
    { name: 'renderError', type: '() => ReactNode', default: '—', description: 'O que mostrar se falhar.' },
    { name: 'group', type: 'ImageGroup', default: '—', description: 'Revela várias imagens juntas (ImageCoordinator).' },
    { name: 'loading', type: "'eager' | 'lazy'", default: '—', description: 'Quando baixar.' },
  ]),
}

export default doc
