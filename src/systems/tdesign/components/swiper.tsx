import { Swiper, type SwiperProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example, lines } from '../kit'

const { SwiperItem } = Swiper

const SLIDES = [
  { alt: 'Paisagem azul', src: picture() },
  { alt: 'Paisagem verde', src: picture('#e3f9e9', '#2ba471') },
  { alt: 'Paisagem roxa', src: picture('#fff1e9', '#834ec2') },
]

const slides = () =>
  SLIDES.map(({ alt, src }) => (
    <SwiperItem key={alt}>
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </SwiperItem>
  ))

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-full" style={{ maxWidth: 420, margin: '0 auto' }}>
    <Swiper
      height={220}
      autoplay={v.autoplay as boolean}
      interval={3000}
      loop={v.loop as boolean}
      animation={v.animation as SwiperProps['animation']}
      direction={v.direction as SwiperProps['direction']}
      type={v.type as SwiperProps['type']}
      navigation={{
        type: v.indicator as 'bars',
        placement: v.placement as 'inside',
        showSlideBtn: v.arrows as 'always',
      }}
    >
      {slides()}
    </Swiper>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('indicator', 'Indicador', 'bars', [['bars', 'Barras'], ['dots', 'Pontos'], ['dots-bar', 'Ponto alongado'], ['fraction', 'Fração']], { prop: 'navigation' }),
    choice('placement', 'Posição do indicador', 'inside', [['inside', 'Dentro'], ['outside', 'Fora']], { prop: 'navigation' }),
    choice('arrows', 'Setas', 'always', [['always', 'Sempre'], ['hover', 'No mouse'], ['never', 'Nunca']], { prop: 'navigation' }),
    choice('animation', 'Transição', 'slide', [['slide', 'Desliza'], ['fade', 'Esmaece']], { prop: 'animation' }),
    choice('direction', 'Direção', 'horizontal', [['horizontal', 'Lado'], ['vertical', 'Cima e baixo']], { prop: 'direction' }),
    choice('type', 'Formato', 'default', [['default', 'Um por vez'], ['card', 'Cartões', 'Mostra os vizinhos.']], { prop: 'type' }),
    bool('autoplay', 'Passar sozinho', false, { prop: 'autoplay' }),
    bool('loop', 'Dar a volta', true, { prop: 'loop' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.type}-${values.direction}-${values.animation}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Swiper <b>reveza informações de mesmo peso no mesmo espaço</b>, como avisos ou destaques.</>}
      sections={[
        {
          title: 'Poucos quadros, com posição visível',
          good: { caption: 'Três quadros e o indicador mostra onde se está.', node: <div style={{ width: 220 }}><Swiper height={120} autoplay={false} navigation={{ type: 'bars' }}>{slides()}</Swiper></div> },
          bad: { caption: 'Sem indicador, não se sabe quantos quadros há nem onde se está.', node: <div style={{ width: 220 }}><Swiper height={120} autoplay={false} navigation={<span />}>{slides()}</Swiper></div> },
        },
      ]}
      tips={['A diretriz sugere de 3 a 5 quadros.', 'Setas e indicador ficam em eixos diferentes, a 90° um do outro.', 'Se passar sozinho, pare quando o mouse estiver em cima.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Swiper'],
      setup: lines("const slides = ['/fotos/1.jpg', '/fotos/2.jpg', '/fotos/3.jpg']"),
      body: jsx(
        'Swiper',
        [
          line('height={220}'),
          v.autoplay ? line('interval={3000}', 'autoplay') : line('autoplay={false}', 'autoplay'),
          raw('loop', !v.loop, 'loop={false}'),
          str('animation', v.animation, 'slide'),
          str('direction', v.direction, 'horizontal'),
          str('type', v.type, 'default'),
          line(`navigation={{ type: '${v.indicator}', placement: '${v.placement}', showSlideBtn: '${v.arrows}' }}`, 'indicator'),
        ],
        lines('{slides.map((src, i) => (', '  <Swiper.SwiperItem key={src}>', '    <img src={src} alt={`Foto ${i + 1}`} width="100%" />', '  </Swiper.SwiperItem>', '))}'),
      ),
    }),
  props: propTable<SwiperProps>()([
    { name: 'height', type: 'number', default: '—', description: 'Altura.' },
    { name: 'autoplay', type: 'boolean', default: 'true', description: 'Passa sozinho.' },
    { name: 'interval', type: 'number', default: '5000', description: 'Tempo em cada quadro, em ms.' },
    { name: 'duration', type: 'number', default: '300', description: 'Tempo da transição.' },
    { name: 'stopOnHover', type: 'boolean', default: 'true', description: 'Pausa com o mouse em cima.' },
    { name: 'loop', type: 'boolean', default: 'true', description: 'Volta ao começo.' },
    { name: 'animation', type: "'slide' | 'fade'", default: "'slide'", description: 'Transição.' },
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Eixo.' },
    { name: 'type', type: "'default' | 'card'", default: "'default'", description: 'Um quadro ou cartões.' },
    { name: 'trigger', type: "'hover' | 'click'", default: "'hover'", description: 'Como o indicador reage.' },
    { name: 'navigation', type: 'SwiperNavigation | TNode', default: '—', description: 'Indicador e setas.' },
    { name: 'current', type: 'number', default: '0', description: 'Quadro atual (ou defaultCurrent).' },
    { name: 'onChange', type: '(current, context) => void', default: '—', description: 'Trocou de quadro.' },
  ]),
}

export default doc
