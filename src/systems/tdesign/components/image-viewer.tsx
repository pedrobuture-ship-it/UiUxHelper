import { Button, ImageViewer, type ImageViewerProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example, lines } from '../kit'

const IMAGES = [picture(), picture('#e3f9e9', '#2ba471'), picture('#fff1e9', '#834ec2')]

const Demo = ({ values: v }: { values: Values }) => (
  <ImageViewer
    images={v.many ? IMAGES : IMAGES.slice(0, 1)}
    title={v.title ? 'Fotos da viagem' : undefined}
    mode={v.mode as ImageViewerProps['mode']}
    navigationArrow={v.arrows as boolean}
    closeOnOverlay={v.overlay as boolean}
    draggable={v.draggable as boolean}
    trigger={({ open }) => <Button onClick={() => open()}>Ver fotos</Button>}
  />
)

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Modo', 'modal', [['modal', 'Sobre a tela'], ['modeless', 'Janela solta', 'A página continua clicável.']], { prop: 'mode' }),
    bool('many', 'Várias imagens', true, { prop: 'images' }),
    bool('title', 'Título', false, { prop: 'title' }),
    bool('arrows', 'Setas', true, { prop: 'navigationArrow' }),
    bool('overlay', 'Fecha no fundo', true, { prop: 'closeOnOverlay' }),
    bool('draggable', 'Arrastar (janela solta)', true, { prop: 'draggable' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.mode}-${values.many}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>ImageViewer <b>amplia imagens</b>, com zoom, giro e passagem entre várias.</>}
      sections={[
        {
          title: 'Deixe claro que abre',
          good: { caption: 'Um botão ou uma miniatura que convida ao clique.', node: <ImageViewer images={IMAGES} trigger={({ open }) => <Button variant="outline" onClick={() => open()}>Ampliar fotos</Button>} /> },
          bad: { caption: 'Imagem minúscula sem indicação de que amplia.', node: <img src={picture()} alt="Paisagem" width={32} height={20} /> },
        },
      ]}
      tips={['Use o título para dizer o que se está vendo.', 'A janela solta serve para comparar a imagem com o texto da página.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ImageViewer', 'Button'],
      setup: lines([v.many ? "const images = ['/fotos/1.jpg', '/fotos/2.jpg', '/fotos/3.jpg']" : "const images = ['/fotos/1.jpg']", 'many']),
      body: jsx('ImageViewer', [
        line('images={images}'),
        raw('title', v.title, 'title="Fotos da viagem"'),
        str('mode', v.mode, 'modal'),
        raw('arrows', !v.arrows, 'navigationArrow={false}'),
        flag('overlay', v.overlay, 'closeOnOverlay'),
        flag('draggable', v.draggable),
        line('trigger={({ open }) => <Button onClick={() => open()}>Ver fotos</Button>}'),
      ]),
    }),
  props: propTable<ImageViewerProps>()([
    { name: 'images', type: 'Array<string | File | ImageInfo>', default: '[]', description: 'Imagens.' },
    { name: 'trigger', type: 'TNode | ({ open }) => TNode', default: '—', description: 'O que abre o visor.' },
    { name: 'visible', type: 'boolean', default: 'false', description: 'Aberto por fora.' },
    { name: 'index', type: 'number', default: '0', description: 'Imagem atual.' },
    { name: 'mode', type: "'modal' | 'modeless'", default: "'modal'", description: 'Sobre a tela ou em janela solta.' },
    { name: 'title', type: 'TNode', default: '—', description: 'Título.' },
    { name: 'imageScale', type: '{ min, max, step }', default: '—', description: 'Limites do zoom.' },
    { name: 'navigationArrow', type: 'TNode', default: 'true', description: 'Setas.' },
    { name: 'closeOnOverlay', type: 'boolean', default: 'false', description: 'Clicar no fundo fecha (modo sobre a tela).' },
    { name: 'closeOnEscKeydown', type: 'boolean', default: 'true', description: 'Esc fecha.' },
    { name: 'draggable', type: 'boolean', default: 'false', description: 'Arrastar a janela solta.' },
    { name: 'onClose', type: '(context) => void', default: '—', description: 'Fechou.' },
  ]),
}

export default doc
