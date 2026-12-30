import {
  Carousel,
  CarouselCard,
  CarouselNav,
  CarouselNavButton,
  CarouselNavContainer,
  CarouselSlider,
  CarouselViewport,
  type CarouselNavContainerProps,
  type CarouselProps,
} from '@fluentui/react-components'
import { bool, choice, range } from '../../controls'
import { example, flag, jsx, line, propTable, raw, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const slides = ['Formatação', 'Limpeza', 'Redes', 'Recuperação', 'Montagem']
const colors = ['#0f548c', '#0e700e', '#8a3707', '#5c2e91', '#7a1d4b']

const doc: ComponentDoc = {
  controls: [
    range('count', 'Slides', 3, [2, 5, 1], { prop: false }),
    choice('layout', 'Navegação', 'inline', [['inline', 'Abaixo'], ['inline-wide', 'Abaixo, larga'], ['overlay', 'Por cima'], ['overlay-wide', 'Por cima, larga']]),
    bool('circular', 'Circular', true, { hint: 'Do último volta ao primeiro.' }),
    bool('autoplay', 'Botão de reprodução', false, { prop: false, hint: 'Se passar sozinho, sempre com um botão de pausa.' }),
  ],

  Preview: ({ values }) => (
    <div style={{ width: 'min(440px, 100%)' }}>
      <Carousel key={`${values.count}-${values.circular}`} circular={values.circular as boolean} announcement={(i, total) => `Slide ${i + 1} de ${total}`}>
        <CarouselViewport>
          <CarouselSlider cardFocus>
            {slides.slice(0, Number(values.count)).map((s, i) => (
              <CarouselCard key={s} aria-label={s}>
                <div style={{ height: 150, display: 'grid', placeItems: 'center', background: colors[i], color: '#fff', fontSize: 22, borderRadius: 8 }}>{s}</div>
              </CarouselCard>
            ))}
          </CarouselSlider>
        </CarouselViewport>
        <CarouselNavContainer
          layout={values.layout as CarouselNavContainerProps['layout']}
          prev={{ 'aria-label': 'Anterior' }}
          next={{ 'aria-label': 'Próximo' }}
          autoplay={values.autoplay ? { 'aria-label': 'Reproduzir ou pausar' } : undefined}
        >
          <CarouselNav>{(i) => <CarouselNavButton aria-label={`Ir para o slide ${i + 1}`} />}</CarouselNav>
        </CarouselNavContainer>
      </Carousel>
    </div>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Alterna entre <b>itens em destaque</b>, como produtos ou imagens, sem sair da página. O que todo mundo
          precisa ver não deve ficar num slide escondido.
        </>
      }
      tips={[
        'Reprodução automática sempre com botão de pausa.',
        'Se o conteúdo tem ações, a pessoa é quem decide avançar.',
        'Em telas de até 600px, ocupa a largura toda e as imagens mantêm a proporção.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Carousel', 'CarouselCard', 'CarouselNav', 'CarouselNavButton', 'CarouselNavContainer', 'CarouselSlider', 'CarouselViewport'],
      body: jsx(
        'Carousel',
        [flag('circular', v.circular), { text: 'announcement={(i, total) => `Slide ${i + 1} de ${total}`}' }],
        [
          line('<CarouselViewport>'),
          line('  <CarouselSlider cardFocus>'),
          ...slides.slice(0, Number(v.count)).map((s) => line(`    <CarouselCard aria-label="${s}">${s}</CarouselCard>`, 'count')),
          line('  </CarouselSlider>'),
          line('</CarouselViewport>'),
          ...jsx(
            'CarouselNavContainer',
            [
              str('layout', v.layout, 'inline'),
              { text: "prev={{ 'aria-label': 'Anterior' }}" },
              { text: "next={{ 'aria-label': 'Próximo' }}" },
              raw('autoplay', v.autoplay, "autoplay={{ 'aria-label': 'Reproduzir ou pausar' }}"),
            ],
            [line('<CarouselNav>{(i) => <CarouselNavButton aria-label={`Slide ${i + 1}`} />}</CarouselNav>')],
          ),
        ],
      ),
    }),

  props: propTable<CarouselProps & CarouselNavContainerProps>()([
    { name: 'circular', type: 'boolean', default: 'false', description: 'Volta ao início depois do último (Carousel).' },
    { name: 'activeIndex', type: 'number', default: '—', description: 'Slide atual, quando controlado (Carousel).' },
    { name: 'align', type: "'center' | 'start' | 'end'", default: "'center'", description: 'Alinhamento do slide (Carousel).' },
    { name: 'groupSize', type: "number | 'auto'", default: "'auto'", description: 'Slides por vez (Carousel).' },
    { name: 'autoplayInterval', type: 'number', default: '4000', description: 'Tempo entre slides, em ms (Carousel).' },
    { name: 'announcement', type: '(index, total) => string', default: '—', description: 'Texto lido a cada troca (Carousel).' },
    { name: 'layout', type: "'inline' | 'inline-wide' | 'overlay' | …", default: "'inline'", description: 'Posição dos controles (CarouselNavContainer).' },
  ]),
}

export default doc
