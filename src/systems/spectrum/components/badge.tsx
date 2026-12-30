import { Badge, type BadgeProps, Text } from '@react-spectrum/s2'
import CheckmarkCircle from '@react-spectrum/s2/icons/CheckmarkCircle'
import { jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): Omit<BadgeProps, 'children'> => ({
  variant: v.variant as BadgeProps['variant'],
  fillStyle: v.fillStyle as BadgeProps['fillStyle'],
  size: v.size as Size,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Aprovado', { prop: 'children' }),
    choice('variant', 'Cor', 'positive', [
      ['neutral', 'Neutra'],
      ['accent', 'Destaque'],
      ['informative', 'Informação'],
      ['positive', 'Positiva'],
      ['notice', 'Atenção'],
      ['negative', 'Negativa'],
      ['purple', 'Roxa', 'As cores sem significado servem para categorias.'],
      ['seafoam', 'Água', 'As cores sem significado servem para categorias.'],
    ]),
    choice('fillStyle', 'Preenchimento', 'bold', [['bold', 'Forte'], ['subtle', 'Suave'], ['outline', 'Contorno']]),
    bool('icon', 'Com ícone', false, { prop: false }),
    sizes(undefined, 'S'),
  ],
  Preview: ({ values }) => (
    <Badge {...toProps(values)}>
      {values.icon ? (
        <>
          <CheckmarkCircle />
          <Text>{String(values.label)}</Text>
        </>
      ) : (
        String(values.label)
      )}
    </Badge>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Badge é um <b>rótulo colorido</b> que classifica ou mostra o estado de um item. Não é clicável.
        </>
      }
      sections={[
        {
          title: 'Um por item',
          good: { caption: 'O estado que mais importa.', node: <div><Badge variant="notice">Vence hoje</Badge></div> },
          bad: {
            caption: 'Vários juntos competem; o resto vira texto comum.',
            node: (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                <Badge variant="notice">Vence hoje</Badge>
                <Badge variant="informative">Boleto</Badge>
                <Badge variant="purple">Loja 3</Badge>
                <Badge variant="positive">Cliente antigo</Badge>
              </div>
            ),
          },
        },
      ]}
      tips={[
        'Evite o azul: parece botão de destaque.',
        'O amarelo é reservado para oferta e desconto.',
        'Só com ícone, apenas sem espaço, e com dica ao passar o mouse.',
        'Num cartão, o lugar preferido é o rodapé, à esquerda.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Badge', ...(v.icon ? ['Text'] : [])],
      icons: v.icon ? ['CheckmarkCircle'] : [],
      body: jsx(
        'Badge',
        [str('variant', v.variant, 'neutral'), str('fillStyle', v.fillStyle, 'bold'), str('size', v.size, 'S')],
        v.icon ? [line('<CheckmarkCircle />', 'icon'), ...jsx('Text', [], [text('label', v.label)])] : [text('label', v.label)],
      ),
    }),
  props: propTable<BadgeProps>()([
    { name: 'variant', type: 'string', default: "'neutral'", description: 'Cor: semântica ou de categoria.' },
    { name: 'fillStyle', type: "'bold' | 'subtle' | 'outline'", default: "'bold'", description: 'Preenchimento.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'S'", description: 'Tamanho.' },
    { name: 'overflowMode', type: "'wrap' | 'truncate'", default: "'wrap'", description: 'Texto que não cabe.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto, com ícone opcional.' },
  ]),
}

export default doc
