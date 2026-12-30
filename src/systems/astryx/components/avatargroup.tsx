import { Avatar, type AvatarProps } from '@astryxdesign/core/Avatar'
import { AvatarGroup, AvatarGroupOverflow, type AvatarGroupProps } from '@astryxdesign/core/AvatarGroup'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { people } from '../data'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    range('visible', 'Avatares à vista', 3, [2, 5, 1], { prop: 'children' }),
    choice('size', 'Tamanho', 'lg', [['sm', 'P'], ['md', 'M'], ['lg', 'G'], ['xl', 'XG']]),
    choice('shape', 'Forma', 'circle', [['circle', 'Círculo'], ['rounded', 'Arredondado'], ['square', 'Quadrado']]),
    bool('overflow', 'Mostrar o resto', true, { prop: 'AvatarGroupOverflow' }),
    bool('clickable', 'Resto clicável', false, { prop: 'onClick' }),
  ],
  Preview: ({ values }) => (
    <AvatarGroup size={values.size as AvatarGroupProps['size']} shape={values.shape as AvatarProps['shape']}>
      {people.slice(0, Number(values.visible)).map((name) => (
        <Avatar key={name} name={name} />
      ))}
      {values.overflow && <AvatarGroupOverflow count={12 - Number(values.visible)} onClick={values.clickable ? () => {} : undefined} />}
    </AvatarGroup>
  ),
  Usage: () => (
    <Usage
      intro={<>AvatarGroup junta <b>várias pessoas numa fileira sobreposta</b>, com um contador para quem não coube.</>}
      sections={[
        {
          title: 'Quantos mostrar',
          good: {
            caption: 'De três a cinco e o resto em número.',
            node: (
              <AvatarGroup>
                <Avatar name="Ana Prado" />
                <Avatar name="Bruno Lima" />
                <Avatar name="Carla Souza" />
                <AvatarGroupOverflow count={9} />
              </AvatarGroup>
            ),
          },
          bad: { caption: 'Uma fila enorme ninguém lê.', node: <AvatarGroup size="sm">{[...people, ...people].map((n, i) => <Avatar key={i} name={n} />)}</AvatarGroup> },
        },
      ]}
      tips={['O tamanho do grupo vale sobre o de cada avatar.', 'Quem corta a lista é o seu código.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Avatar', 'AvatarGroup', ...(v.overflow ? ['AvatarGroupOverflow'] : [])],
      body: jsx(
        'AvatarGroup',
        [str('size', v.size, 'md'), str('shape', v.shape, 'circle')],
        [
          ...people.slice(0, Number(v.visible)).map((n) => line(`<Avatar name="${n}" />`, 'visible')),
          ...(v.overflow ? [line(`<AvatarGroupOverflow count={${12 - Number(v.visible)}}${v.clickable ? ' onClick={() => {}}' : ''} />`, 'overflow')] : []),
        ],
      ),
    }),
  props: propTable<AvatarGroupProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Avatar e, no fim, AvatarGroupOverflow.' },
    { name: 'size', type: "'xsm' | … | 'xl' | número", default: "'md'", description: 'Tamanho de todos.' },
    { name: 'shape', type: "'circle' | 'rounded' | 'square'", default: "'circle'", description: 'Forma de todos.' },
  ]),
}

export default doc
