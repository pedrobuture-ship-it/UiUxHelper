import { BrCarousel, type BrCarouselProps } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const slides = ['Campanha de vacinação', 'Atualize seu cadastro', 'Novos horários de atendimento']

const slide = (text: string) => (
  <div key={text} style={{ display: 'grid', placeItems: 'center', height: 130, width: '100%', fontSize: 18, textAlign: 'center', padding: '0 48px' }}>{text}</div>
)

const places = [
  ['in', 'Dentro'],
  ['out', 'Fora'],
  ['off', 'Sem'],
] as [string, string][]

const doc: ComponentDoc = {
  controls: [choice('arrows', 'Setas', 'out', places), choice('bullets', 'Marcadores', 'out', places), bool('circular', 'Circular', true)],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <BrCarousel
        key={`${values.arrows}-${values.bullets}-${values.circular}`}
        arrows={values.arrows as BrCarouselProps['arrows']}
        bullets={values.bullets as BrCarouselProps['bullets']}
        circular={values.circular as boolean}
      >
        {slides.map(slide)}
      </BrCarousel>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Carrossel alterna <b>destaques no mesmo espaço</b>. Muita gente vê só o primeiro: não ponha ali o que é essencial.
        </>
      }
      sections={[
        {
          title: 'Movimento',
          good: { caption: 'A pessoa avança quando quiser.', node: <BrCarousel arrows="out" bullets="out">{slides.slice(0, 2).map(slide)}</BrCarousel> },
          bad: { caption: 'Trocar sozinho atrapalha quem lê devagar ou usa leitor de tela.', node: <p>Passa a cada 2 segundos, sem pausa.</p> },
        },
      ]}
      tips={['Poucos itens, de três a cinco.', 'Se usar autoplay, dê como pausar.', 'Dê altura ao carrossel: sem um contêiner medido, os slides não aparecem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrCarousel'],
      body: jsx(
        'BrCarousel',
        [str('arrows', v.arrows), str('bullets', v.bullets), flag('circular', v.circular)],
        slides.map((s) => line(`<div>${s}</div>`)),
      ),
    }),
  props: propTable<BrCarouselProps>()([
    { name: 'arrows', type: "'in' | 'out' | 'off'", default: '—', description: 'Onde ficam as setas.' },
    { name: 'bullets', type: "'in' | 'out' | 'off'", default: '—', description: 'Onde ficam os marcadores.' },
    { name: 'circular', type: 'boolean', default: 'false', description: 'Do último volta ao primeiro.' },
    { name: 'autoplay', type: 'false | number', default: 'false', description: 'Troca sozinho, a cada tantos milissegundos.' },
  ]),
}

export default doc
