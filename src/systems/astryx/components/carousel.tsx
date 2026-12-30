import { Card } from '@astryxdesign/core/Card'
import { Carousel, type CarouselProps } from '@astryxdesign/core/Carousel'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const products = ['Caneca', 'Bolsa', 'Caderno', 'Camiseta', 'Boné', 'Garrafa', 'Adesivo']

const doc: ComponentDoc = {
  controls: [
    choice('gap', 'Espaço entre itens', '2', [['0', '0'], ['1', '1'], ['2', '2'], ['4', '4']]),
    bool('hasButtons', 'Botões', true),
    bool('hasEdgeFade', 'Borda esmaecida', true),
    bool('hasSnap', 'Parar em cada item'),
    bool('hasLoop', 'Dar a volta'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <Carousel label="Produtos em destaque" gap={Number(values.gap) as 2} hasButtons={values.hasButtons as boolean} hasEdgeFade={values.hasEdgeFade as boolean} hasSnap={values.hasSnap as boolean} hasLoop={values.hasLoop as boolean}>
        {products.map((p) => (
          <Card key={p} width={140} height={120}>
            <Text>{p}</Text>
          </Card>
        ))}
      </Carousel>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Carousel põe itens numa <b>fileira que rola de lado</b>, sem avançar sozinho.</>}
      sections={[
        {
          title: 'O que pode ficar escondido',
          good: { caption: 'Sugestões e galerias: ver todas é opcional.', node: <div>Você também pode gostar → → →</div> },
          bad: { caption: 'Aviso ou preço obrigatório fora da vista será perdido.', node: <div>Termos do contrato → → →</div> },
        },
      ]}
      tips={['Dê um label que diga o que há dentro.', 'Não aninhe um carrossel em outro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Card', 'Carousel'],
      body: jsx(
        'Carousel',
        [
          line('label="Produtos em destaque"'),
          num('gap', v.gap, 1),
          !v.hasButtons && line('hasButtons={false}', 'hasButtons'),
          !v.hasEdgeFade && line('hasEdgeFade={false}', 'hasEdgeFade'),
          flag('hasSnap', v.hasSnap),
          flag('hasLoop', v.hasLoop),
        ],
        [line('<Card width={140}>Caneca</Card>'), line('<Card width={140}>Bolsa</Card>')],
      ),
    }),
  props: propTable<CarouselProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Itens.' },
    { name: 'label', type: 'string', default: "'Carousel'", description: 'Nome da região.' },
    { name: 'gap', type: '0 | 0.5 | 1 | 1.5 | 2 | 3 | 4', default: '1', description: 'Espaço entre itens.' },
    { name: 'hasButtons', type: 'boolean', default: 'true', description: 'Anterior e próximo.' },
    { name: 'hasEdgeFade', type: 'boolean', default: 'true', description: 'Sinaliza que há mais.' },
    { name: 'hasSnap', type: 'boolean | SnapPaging', default: 'false', description: 'Para alinhado a um item.' },
    { name: 'hasLoop', type: 'boolean', default: 'false', description: 'Volta ao começo.' },
    { name: 'handleRef', type: 'Ref<CarouselHandle>', default: '—', description: 'scrollNext, scrollPrev, scrollTo.' },
  ]),
}

export default doc
