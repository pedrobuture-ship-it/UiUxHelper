import { Image, type ImageProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const Demo = ({ values: v }: { values: Values }) => (
  <Image
    key={String(v.broken)}
    src={v.broken ? 'data:image/png;base64,AAAA' : picture()}
    alt="Paisagem com montanhas"
    fit={v.fit as ImageProps['fit']}
    shape={v.shape as ImageProps['shape']}
    gallery={v.gallery as boolean}
    overlayContent={v.overlay ? <div style={{ padding: '4px 8px', background: 'var(--td-mask-active)', color: '#fff', fontSize: 12 }}>Março de 2026</div> : undefined}
    overlayTrigger={v.hover ? 'hover' : 'always'}
    style={{ width: 200, height: 200 }}
  />
)

const doc: ComponentDoc = {
  controls: [
    select('fit', 'Encaixe', 'cover', [['cover', 'Preenche e corta'], ['contain', 'Inteira'], ['fill', 'Estica'], ['none', 'Tamanho original'], ['scale-down', 'Só reduz']], { prop: 'fit' }),
    choice('shape', 'Forma', 'square', [['square', 'Reta'], ['round', 'Arredondada'], ['circle', 'Círculo']], { prop: 'shape' }),
    bool('gallery', 'Pilha de galeria', false, { prop: 'gallery' }),
    bool('overlay', 'Legenda por cima', false, { prop: 'overlayContent' }),
    bool('hover', 'Legenda só no mouse', false, { prop: 'overlayTrigger' }),
    bool('broken', 'Simular erro', false, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Image <b>exibe uma imagem</b> com estados de carregamento e de erro já resolvidos.</>}
      sections={[
        {
          title: 'Larguras iguais',
          good: { caption: 'Mesma largura e mesmo vão: a página fica em ordem.', node: <span className="row">{['#d9e1ff', '#e3f9e9'].map((c) => <Image key={c} src={picture(c)} alt="Paisagem" fit="cover" style={{ width: 100, height: 70 }} />)}</span> },
          bad: { caption: 'Tamanhos soltos criam vãos desiguais.', node: <span className="row">{[[120, 80], [50, 110], [80, 40]].map(([w, h]) => <Image key={w} src={picture()} alt="Paisagem" fit="cover" style={{ width: w, height: h }} />)}</span> },
        },
      ]}
      tips={['Sem pré-visualização ao clicar, não use imagens pequenas demais.', 'Para ampliar, combine com o ImageViewer.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Image'],
      body: jsx('Image', [
        line(v.broken ? 'src="/imagens/nao-existe.jpg"' : 'src="/imagens/paisagem.jpg"', 'broken'),
        line('alt="Paisagem com montanhas"'),
        str('fit', v.fit, 'fill'),
        str('shape', v.shape, 'square'),
        flag('gallery', v.gallery),
        raw('overlay', v.overlay, 'overlayContent={<div>Março de 2026</div>}'),
        raw('hover', v.hover, 'overlayTrigger="hover"'),
        line('style={{ width: 200, height: 200 }}'),
      ]),
    }),
  props: propTable<ImageProps>()([
    { name: 'src', type: 'string | File', default: '—', description: 'Endereço ou arquivo.' },
    { name: 'alt', type: 'string', default: "''", description: 'Descrição.' },
    { name: 'fit', type: "'contain' | 'cover' | 'fill' | 'none' | 'scale-down'", default: "'fill'", description: 'Como preenche a caixa.' },
    { name: 'position', type: 'string', default: "'center'", description: 'Parte que fica visível.' },
    { name: 'shape', type: "'circle' | 'round' | 'square'", default: "'square'", description: 'Forma.' },
    { name: 'lazy', type: 'boolean', default: 'false', description: 'Carrega quando entra na tela.' },
    { name: 'placeholder', type: 'TNode', default: '—', description: 'Antes de carregar.' },
    { name: 'loading', type: 'TNode', default: '—', description: 'Enquanto carrega.' },
    { name: 'error', type: 'TNode', default: '—', description: 'Quando falha.' },
    { name: 'fallback', type: 'string', default: "''", description: 'Imagem reserva.' },
    { name: 'gallery', type: 'boolean', default: 'false', description: 'Sombra de pilha.' },
    { name: 'overlayContent', type: 'TNode', default: '—', description: 'Camada por cima.' },
    { name: 'overlayTrigger', type: "'always' | 'hover'", default: "'always'", description: 'Quando a camada aparece.' },
    { name: 'srcset', type: 'ImageSrcset', default: '—', description: 'Versões em formatos modernos.' },
  ]),
}

export default doc
