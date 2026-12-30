import { AspectRatio, type AspectRatioProps } from '@astryxdesign/core/AspectRatio'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('ratio', 'Proporção', '16/9', [['1', '1:1'], ['4/3', '4:3'], ['16/9', '16:9'], ['21/9', '21:9']]),
    choice('fit', 'Encaixe', 'cover', [['cover', 'Cobrir'], ['contain', 'Conter'], ['center', 'Centro']]),
    choice('shape', 'Forma', 'rectangle', [['rectangle', 'Retângulo'], ['ellipse', 'Elipse']]),
  ],
  Preview: ({ values }) => {
    const [w, h = 1] = String(values.ratio).split('/').map(Number)
    return (
      <div className="ax-narrow">
        <AspectRatio ratio={w! / h} fit={values.fit as AspectRatioProps['fit']} shape={values.shape as AspectRatioProps['shape']}>
          <img src={picture('#8ecbff', '#2f5d8c')} alt="Desenho de uma montanha ao sol" />
        </AspectRatio>
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>AspectRatio mantém a <b>proporção de fotos e vídeos</b> enquanto a largura muda.</>}
      sections={[
        {
          title: 'Mídia, não leiaute',
          good: { caption: 'Capa de um cartão sempre na mesma proporção.', node: <div style={{ width: 160 }}><AspectRatio ratio={16 / 9} fit="cover"><img src={picture('#ffd0a8', '#8c4a2f')} alt="Paisagem" /></AspectRatio></div> },
          bad: { caption: 'Blocos de texto não têm proporção fixa: o conteúdo seria cortado.', node: <div style={{ width: 160 }}><AspectRatio ratio={4}><div>Um parágrafo longo que não cabe nessa caixa de proporção fixa e acaba cortado no meio da frase.</div></AspectRatio></div> },
        },
      ]}
      tips={['A largura vem do contêiner; não defina só a altura.', 'Um filho só; legendas vão num invólucro junto com a imagem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AspectRatio'],
      body: jsx('AspectRatio', [line(`ratio={${String(v.ratio).replace('/', ' / ')}}`, 'ratio'), str('fit', v.fit, ''), str('shape', v.shape, 'rectangle')], [line('<img src="/fotos/serra.jpg" alt="Serra ao entardecer" />')]),
    }),
  props: propTable<AspectRatioProps>()([
    { name: 'ratio', type: 'number', default: '—', description: 'Largura dividida por altura.' },
    { name: 'fit', type: "'cover' | 'contain' | 'center'", default: '—', description: 'Como o filho se ajusta.' },
    { name: 'shape', type: "'rectangle' | 'ellipse'", default: "'rectangle'", description: 'Recorte.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Imagem ou vídeo.' },
  ]),
}

export default doc
