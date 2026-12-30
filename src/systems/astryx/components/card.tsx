import { Card, type CardProps } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const variants = ['default', 'muted', 'transparent', 'blue', 'cyan', 'gray', 'green', 'orange', 'pink', 'purple', 'red', 'teal', 'yellow'] as const

const doc: ComponentDoc = {
  controls: [
    select('variant', 'Fundo', 'default', variants.map((v) => [v, v] as [string, string])),
    choice('padding', 'Espaço interno', '4', [['0', '0'], ['2', '2'], ['4', '4'], ['8', '8']]),
    choice('elevation', 'Sombra', 'none', [['none', 'Nenhuma'], ['low', 'Baixa'], ['med', 'Média'], ['high', 'Alta']]),
  ],
  Preview: ({ values }) => (
    <div className="ax-narrow">
      <Card variant={values.variant as CardProps['variant']} padding={Number(values.padding) as 4} elevation={values.elevation as CardProps['elevation']}>
        <Heading level={3}>Caneca esmaltada</Heading>
        <Text type="supporting">Azul, 300 ml · R$ 39,90</Text>
      </Card>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Card é o contêiner com borda de <b>um item independente</b>: algo que dá para reordenar, remover ou acionar sozinho.</>}
      sections={[
        {
          title: 'Item ou seção',
          good: { caption: 'Um cartão por produto.', node: <div className="row"><Card><Text>Caneca</Text></Card><Card><Text>Bolsa</Text></Card></div> },
          bad: { caption: 'Cartão dentro de cartão só acumula bordas.', node: <Card><Card><Card><Text>Conteúdo</Text></Card></Card></Card> },
        },
      ]}
      tips={['Regiões de página ("Configurações gerais") são Section.', 'Cores de cartão classificam; para estado use Banner ou Badge.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Card', 'Text'],
      body: jsx('Card', [str('variant', v.variant, 'default'), num('padding', v.padding, 4), str('elevation', v.elevation, 'none')], [line('<Text>Caneca esmaltada</Text>')]),
    }),
  props: propTable<CardProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo do item.' },
    { name: 'variant', type: "'default' | 'muted' | 'transparent' | cores", default: "'default'", description: 'Fundo.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: 'do tema', description: 'Espaço interno.' },
    { name: 'elevation', type: "'none' | 'low' | 'med' | 'high'", default: "'none'", description: 'Sombra.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura.' },
    { name: 'height', type: 'number | string', default: '—', description: 'Altura.' },
  ]),
}

export default doc
