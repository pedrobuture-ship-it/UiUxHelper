import { Button } from '@astryxdesign/core/Button'
import { Overlay, type OverlayProps } from '@astryxdesign/core/Overlay'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const image = <img src={picture('#8ecbff', '#2f5d8c')} alt="Desenho de uma serra" style={{ display: 'block', width: 240, height: 180, objectFit: 'cover' }} />

const doc: ComponentDoc = {
  controls: [
    choice('showOn', 'Quando aparece', 'always', [['always', 'Sempre'], ['hover', 'Ao apontar'], ['focus', 'Ao focar'], ['hover-or-focus', 'Os dois']]),
    choice('scrim', 'Véu', 'dark', [['dark', 'Escuro'], ['light', 'Claro'], ['none', 'Sem véu']]),
    choice('position', 'Posição', 'bottom', [['fill', 'Tudo'], ['bottom', 'Embaixo'], ['top', 'Em cima']]),
    choice('align', 'Alinhamento', 'center', [['start', 'Começo'], ['center', 'Centro'], ['end', 'Fim']]),
  ],
  Preview: ({ values }) => (
    <Overlay
      content={<Button label="Ver rápido" size="sm" />}
      showOn={values.showOn as OverlayProps['showOn']}
      scrim={values.scrim === 'none' ? false : (values.scrim as 'dark' | 'light')}
      position={values.position as OverlayProps['position']}
      align={values.align as OverlayProps['align']}
    >
      {image}
    </Overlay>
  ),
  Usage: () => (
    <Usage
      intro={<>Overlay põe <b>ações ou rótulos sobre uma imagem</b>, um vídeo ou um cartão.</>}
      sections={[
        {
          title: 'O que não pode sumir',
          good: { caption: 'Ação extra sobre a foto; o nome fica fora.', node: <div>foto [Ver rápido] · Caneca · R$ 39,90</div> },
          bad: { caption: 'Preço só no hover não existe no toque.', node: <div>foto (preço só ao apontar)</div> },
        },
      ]}
      tips={['Dê um rótulo claro à ação.', 'Para flutuar fora da superfície, Popover, Tooltip ou Dialog.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Overlay'],
      body: jsx(
        'Overlay',
        [line('content={<Button label="Ver rápido" size="sm" />}'), str('showOn', v.showOn, 'always'), v.scrim === 'none' ? line('scrim={false}', 'scrim') : str('scrim', v.scrim, 'dark'), str('position', v.position, 'fill'), str('align', v.align, 'end')],
        [line('<img src="/fotos/serra.jpg" alt="Serra" />')],
      ),
    }),
  props: propTable<OverlayProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'O que vai por cima.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'A base.' },
    { name: 'showOn', type: "'always' | 'hover' | 'focus' | 'hover-or-focus'", default: "'always'", description: 'Quando aparece.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Controlado.' },
    { name: 'scrim', type: "'dark' | 'light' | false", default: "'dark'", description: 'Véu.' },
    { name: 'position', type: "'fill' | 'bottom' | 'top'", default: "'fill'", description: 'Onde.' },
    { name: 'align', type: "'start' | 'center' | 'end'", default: "'end'", description: 'Alinhamento.' },
  ]),
}

export default doc
