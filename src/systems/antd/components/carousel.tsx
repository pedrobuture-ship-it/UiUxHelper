import { Carousel, type CarouselProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const slides = [
  ['#1d4ed8', 'Prazo de inscrição até sexta'],
  ['#6d28d9', 'Novo relatório de estoque'],
  ['#0f766e', 'Treinamento dia 14'],
]

const doc: ComponentDoc = {
  controls: [
    bool('arrows', 'Setas', true),
    bool('dots', 'Pontos', true),
    choice('dotPlacement', 'Posição dos pontos', 'bottom', [['bottom', 'Base'], ['top', 'Topo'], ['start', 'Início'], ['end', 'Fim']]),
    choice('effect', 'Transição', 'scrollx', [['scrollx', 'Deslizar'], ['fade', 'Esmaecer']]),
    bool('autoplay', 'Passar sozinho', false, { hint: 'Movimento automático distrai: deixe a pessoa parar.' }),
    range('autoplaySpeed', 'Tempo por slide (ms)', 3000, [1000, 8000, 500]),
    bool('infinite', 'Voltar ao começo', true),
    bool('draggable', 'Arrastar com o mouse'),
  ],
  Preview: ({ values: v }) => (
    <div className="an-wide">
      <Carousel
        key={`${v.dotPlacement}-${v.effect}-${v.autoplay}-${v.infinite}-${v.draggable}`}
        arrows={v.arrows as boolean}
        dots={v.dots as boolean}
        dotPlacement={v.dotPlacement as CarouselProps['dotPlacement']}
        effect={v.effect as CarouselProps['effect']}
        autoplay={v.autoplay as boolean}
        autoplaySpeed={Number(v.autoplaySpeed)}
        infinite={v.infinite as boolean}
        draggable={v.draggable as boolean}
      >
        {slides.map(([color, text]) => (
          <div key={text}>
            <div style={{ display: 'grid', placeItems: 'center', height: 180, padding: '0 40px', textAlign: 'center', background: color, color: '#fff', fontSize: 18 }}>{text}</div>
          </div>
        ))}
      </Carousel>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Alterna conteúdos de mesmo nível no mesmo espaço, como destaques ou imagens.</>}
      sections={[
        {
          title: 'O que vai dentro',
          good: { caption: 'Destaques que a pessoa pode perder sem prejuízo.', node: <p>Novidades e campanhas</p> },
          bad: { caption: 'Informação essencial escondida no terceiro slide.', node: <p>Prazo de pagamento, só no slide 3</p> },
        },
      ]}
      tips={['Poucos slides.', 'Com autoplay, dê tempo suficiente para ler.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Carousel'],
      body: jsx(
        'Carousel',
        [
          flag('arrows', v.arrows),
          !v.dots && { key: 'dots', text: 'dots={false}' },
          str('dotPlacement', v.dotPlacement, 'bottom'),
          str('effect', v.effect, 'scrollx'),
          flag('autoplay', v.autoplay),
          v.autoplay ? num('autoplaySpeed', v.autoplaySpeed, 3000) : false,
          !v.infinite && { key: 'infinite', text: 'infinite={false}' },
          flag('draggable', v.draggable),
        ],
        lines('<div>Prazo de inscrição até sexta</div>', '<div>Novo relatório de estoque</div>', '<div>Treinamento dia 14</div>'),
      ),
    }),
  props: propTable<CarouselProps>()([
    { name: 'arrows', type: 'boolean', default: 'false', description: 'Setas laterais.' },
    { name: 'dots', type: 'boolean | { className }', default: 'true', description: 'Indicadores.' },
    { name: 'dotPlacement', type: "'top' | 'bottom' | 'start' | 'end'", default: "'bottom'", description: 'Onde ficam.' },
    { name: 'effect', type: "'scrollx' | 'fade'", default: "'scrollx'", description: 'Transição.' },
    { name: 'autoplay', type: 'boolean | { dotDuration }', default: 'false', description: 'Troca automática.' },
    { name: 'autoplaySpeed', type: 'number', default: '3000', description: 'Espera entre slides (ms).' },
    { name: 'speed', type: 'number', default: '500', description: 'Duração da animação (ms).' },
    { name: 'infinite', type: 'boolean', default: 'true', description: 'Dá a volta.' },
    { name: 'draggable', type: 'boolean', default: 'false', description: 'Arrastar no computador.' },
    { name: 'adaptiveHeight', type: 'boolean', default: 'false', description: 'Altura conforme o slide.' },
    { name: 'afterChange', type: '(atual) => void', default: '—', description: 'Terminou de trocar.' },
  ]),
}

export default doc
