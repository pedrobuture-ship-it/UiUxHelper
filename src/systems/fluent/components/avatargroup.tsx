import {
  AvatarGroup,
  AvatarGroupItem,
  AvatarGroupPopover,
  partitionAvatarGroupItems,
  type AvatarGroupProps,
} from '@fluentui/react-components'
import { example, jsx, line, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const names = ['Marina Souza', 'Caio Lima', 'Bia Rocha', 'Davi Melo', 'Lara Nunes', 'Igor Alves', 'Nina Costa', 'Theo Ramos', 'Sofia Dias', 'Raul Pires']

const layouts = [
  { value: 'spread', hint: 'Lado a lado, o padrão. Permite mostrar presença e atividade.' },
  { value: 'stack', hint: 'Sobrepostos, para economizar espaço. Só mostra o anel de atividade.' },
  { value: 'pie', hint: 'Duas ou três pessoas num círculo, para espaços mínimos. Sem presença nem atividade.' },
]

function Group({ layout, size, count }: { layout: AvatarGroupProps['layout']; size: number; count: number }) {
  const { inlineItems, overflowItems } = partitionAvatarGroupItems({ items: names.slice(0, count), layout })
  return (
    <AvatarGroup layout={layout} size={size as AvatarGroupProps['size']}>
      {inlineItems.map((name) => (
        <AvatarGroupItem name={name} key={name} />
      ))}
      {overflowItems && (
        <AvatarGroupPopover>
          {overflowItems.map((name) => (
            <AvatarGroupItem name={name} key={name} />
          ))}
        </AvatarGroupPopover>
      )}
    </AvatarGroup>
  )
}

const toProps = (v: Values) => ({
  layout: v.layout as AvatarGroupProps['layout'],
  size: Number(v.size),
  count: Number(v.count),
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'layout', label: 'Disposição', default: 'stack', options: layouts },
    { type: 'range', key: 'count', prop: false, label: 'Pessoas', default: 8, min: 2, max: 10, step: 1, hint: 'O que não cabe vai para um botão com a contagem; clique nele no resultado.' },
    { type: 'choice', key: 'size', label: 'Tamanho', default: '40', options: ['32', '40', '56'].map((value) => ({ value })) },
  ],

  Preview: ({ values }) => <Group {...toProps(values)} />,
  Sample: ({ option }) => <Group layout={option as AvatarGroupProps['layout']} size={24} count={3} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Use para mostrar <b>várias pessoas juntas</b>, como os participantes de uma reunião. Para uma só,
          use o <b>Avatar</b>.
        </>
      }
      sections={[
        {
          title: 'Muita gente',
          good: { caption: 'Poucos visíveis e o resto contado.', node: <Group layout="stack" size={32} count={10} /> },
          bad: {
            caption: 'Todos abertos ocupam a linha e não dizem quantos são.',
            node: (
              <AvatarGroup size={32}>
                {names.slice(0, 8).map((name) => (
                  <AvatarGroupItem name={name} key={name} />
                ))}
              </AvatarGroup>
            ),
          },
        },
      ]}
      tips={['A disposição "pie" serve para 2 ou 3 pessoas, como num bate-papo em grupo.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['AvatarGroup', 'AvatarGroupItem', 'AvatarGroupPopover', 'partitionAvatarGroupItems'],
      setup: [
        line(`const names = [${names.slice(0, Number(v.count)).map((n) => `'${n}'`).join(', ')}]`, 'count'),
        line('const { inlineItems, overflowItems } = partitionAvatarGroupItems({', undefined),
        line('  items: names,'),
        line(`  layout: '${v.layout}',`, 'layout'),
        line('})'),
        line(''),
      ],
      body: jsx(
        'AvatarGroup',
        [str('layout', v.layout, 'spread'), raw('size', v.size !== '32', `size={${v.size}}`)],
        [
          line('{inlineItems.map((name) => <AvatarGroupItem name={name} key={name} />)}'),
          line('{overflowItems && ('),
          line('  <AvatarGroupPopover>'),
          line('    {overflowItems.map((name) => <AvatarGroupItem name={name} key={name} />)}'),
          line('  </AvatarGroupPopover>'),
          line(')}'),
        ],
      ),
    }),

  props: propTable<AvatarGroupProps>()([
    { name: 'layout', type: "'spread' | 'stack' | 'pie'", default: "'spread'", description: 'Como os avatares se organizam.' },
    { name: 'size', type: '16 a 128', default: '32', description: 'Tamanho de todos os avatares.' },
  ]),
}

export default doc
