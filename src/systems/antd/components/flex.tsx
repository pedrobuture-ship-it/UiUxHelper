import { Button, Flex, type FlexProps } from 'antd'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const gaps = { '0': 0, small: 'small', medium: 'medium', large: 'large' } as const

const doc: ComponentDoc = {
  controls: [
    bool('vertical', 'Em coluna'),
    select(
      'justify',
      'Eixo principal',
      'flex-start',
      [
        ['flex-start', 'Início'],
        ['center', 'Centro'],
        ['flex-end', 'Fim'],
        ['space-between', 'Espaço entre'],
        ['space-around', 'Espaço ao redor'],
        ['space-evenly', 'Espaço igual'],
      ],
      { hint: 'Valor de justify-content.' },
    ),
    select(
      'align',
      'Eixo cruzado',
      'center',
      [
        ['flex-start', 'Início'],
        ['center', 'Centro'],
        ['flex-end', 'Fim'],
        ['stretch', 'Esticado'],
      ],
      { hint: 'Valor de align-items.' },
    ),
    choice('gap', 'Intervalo', 'small', [
      ['0', '0'],
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    bool('wrap', 'Quebrar linha', false, { hint: 'Sem isto, os itens se espremem numa linha só.' }),
  ],
  Preview: ({ values: v }) => (
    <Flex
      className="an-wide an-block"
      style={{ display: 'flex', height: 190, padding: 12, overflow: 'auto' }}
      vertical={v.vertical as boolean}
      justify={String(v.justify)}
      align={String(v.align)}
      gap={gaps[v.gap as keyof typeof gaps]}
      wrap={v.wrap as boolean}
    >
      <Button type="primary">Salvar</Button>
      <Button>Visualizar</Button>
      <Button>Duplicar</Button>
      <Button type="text">Descartar</Button>
    </Flex>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Flex é uma caixa com <code>display: flex</code> e os intervalos do tema. Alinha blocos em linha ou coluna sem envolver cada
          filho num elemento extra.
        </>
      }
      sections={[
        {
          title: 'Flex ou Space',
          good: {
            caption: 'Flex para montar o leiaute: título de um lado, ação do outro.',
            node: (
              <Flex justify="space-between" align="center">
                <b>Pedidos</b>
                <Button size="small">Novo</Button>
              </Flex>
            ),
          },
          bad: {
            caption: 'Margens escritas à mão fogem da escala do tema.',
            node: (
              <div>
                <b style={{ marginRight: 93 }}>Pedidos</b>
                <Button size="small">Novo</Button>
              </div>
            ),
          },
        },
      ]}
      tips={['Para itens pequenos lado a lado (botões, etiquetas), o Space resolve com menos código.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Flex'],
      body: jsx(
        'Flex',
        [
          flag('vertical', v.vertical),
          str('justify', v.justify, 'flex-start'),
          { key: 'align', text: `align="${v.align}"` },
          v.gap !== '0' && { key: 'gap', text: `gap="${v.gap}"` },
          flag('wrap', v.wrap),
        ],
        lines('<Button type="primary">Salvar</Button>', '<Button>Visualizar</Button>', '<Button>Duplicar</Button>', '<Button type="text">Descartar</Button>'),
      ),
    }),
  props: propTable<FlexProps>()([
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Empilha os filhos.' },
    { name: 'justify', type: 'justify-content', default: 'normal', description: 'Alinhamento no eixo principal.' },
    { name: 'align', type: 'align-items', default: 'normal', description: 'Alinhamento no eixo cruzado.' },
    { name: 'gap', type: "'small' | 'medium' | 'large' | number | string", default: '—', description: 'Espaço entre os filhos.' },
    { name: 'wrap', type: 'boolean | flex-wrap', default: 'nowrap', description: 'Permite várias linhas.' },
    { name: 'flex', type: 'flex', default: 'normal', description: 'Atalho CSS flex da própria caixa.' },
    { name: 'component', type: 'ElementType', default: "'div'", description: 'Elemento renderizado.' },
  ]),
}

export default doc
