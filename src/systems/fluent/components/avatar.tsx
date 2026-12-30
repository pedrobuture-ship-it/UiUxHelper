import { Avatar, type AvatarProps } from '@fluentui/react-components'
import lagarto from '../../../assets/lagarto.svg'
import { example, jsx, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const colors = [
  { value: 'neutral', hint: 'Cinza, o padrão. Discreto, não compete com o conteúdo.' },
  { value: 'brand', hint: 'Cor da marca. Bom para destacar a própria pessoa.' },
  { value: 'colorful', hint: 'Cor escolhida a partir do nome: ajuda a diferenciar pessoas numa lista.' },
]

const toProps = (v: Values): AvatarProps => ({
  name: String(v.name),
  color: v.color as AvatarProps['color'],
  size: Number(v.size) as AvatarProps['size'],
  shape: v.shape as AvatarProps['shape'],
  image: v.image ? { src: lagarto } : undefined,
  badge: v.presence === 'none' ? undefined : { status: v.presence as 'available' },
  active: v.active ? 'active' : 'unset',
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'color', label: 'Cor', default: 'brand', options: colors },
    { type: 'text', key: 'name', label: 'Nome', default: 'Marina Souza', hint: 'Sem foto, o avatar mostra as iniciais.' },
    { type: 'boolean', key: 'image', label: 'Foto', default: false, hint: 'Uma foto ou logo no lugar das iniciais.' },
    {
      type: 'select',
      key: 'size',
      label: 'Tamanho',
      default: '56',
      options: ['24', '32', '40', '56', '72', '96'].map((value) => ({ value })),
      hint: 'Até 32, o ícone de presença fica difícil de ver: mostre o status também em texto.',
    },
    {
      type: 'choice',
      key: 'shape',
      label: 'Formato',
      default: 'circular',
      options: [
        { value: 'circular', label: 'Redondo', hint: 'Para pessoas.' },
        { value: 'square', label: 'Quadrado', hint: 'Para grupos: equipe, organização ou empresa.' },
      ],
    },
    {
      type: 'choice',
      key: 'presence',
      prop: 'badge',
      label: 'Presença',
      default: 'none',
      options: [
        { value: 'none', label: 'Sem' },
        { value: 'available', label: 'Livre' },
        { value: 'busy', label: 'Ocupado' },
        { value: 'away', label: 'Ausente' },
      ],
      hint: 'Mostra o status da pessoa.',
    },
    { type: 'boolean', key: 'active', label: 'Em atividade', default: false, hint: 'Anel para algo acontecendo agora, como alguém falando numa chamada.' },
  ],

  Preview: ({ values }) => <Avatar {...toProps(values)} />,
  Sample: ({ values, option }) => <Avatar name={String(values.name)} color={option as AvatarProps['color']} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Use um avatar para <b>representar uma pessoa ou um grupo</b>. Para várias pessoas juntas, use o{' '}
          <b>Avatar group</b>.
        </>
      }
      sections={[
        {
          title: 'Formato',
          good: {
            caption: 'Pessoa redonda, equipe quadrada.',
            node: (
              <div className="row">
                <Avatar name="Marina Souza" color="colorful" />
                <Avatar name="Time Design" shape="square" color="colorful" />
              </div>
            ),
          },
          bad: {
            caption: 'Uma pessoa quadrada parece ser uma equipe.',
            node: (
              <div className="row">
                <Avatar name="Marina Souza" shape="square" color="colorful" />
                <Avatar name="Time Design" color="colorful" />
              </div>
            ),
          },
        },
      ]}
      tips={[
        'O avatar é estático. Se ele for clicável, cuide do foco, do teclado e do tabindex.',
        'Em tamanhos pequenos, repita o status em texto, por exemplo num tooltip.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Avatar'],
      body: jsx('Avatar', [
        str('name', v.name),
        str('color', v.color, 'neutral'),
        raw('size', v.size !== '32', `size={${v.size}}`),
        str('shape', v.shape, 'circular'),
        raw('image', v.image, "image={{ src: '/foto.png' }}"),
        raw('presence', v.presence !== 'none', `badge={{ status: '${v.presence}' }}`),
        raw('active', v.active, 'active="active"'),
      ]),
    }),

  props: propTable<AvatarProps>()([
    { name: 'name', type: 'string', default: '—', description: 'Nome, usado nas iniciais e no texto acessível.' },
    { name: 'image', type: 'Slot', default: '—', description: 'Foto, por exemplo { src }.' },
    { name: 'color', type: "'neutral' | 'brand' | 'colorful' | cor nomeada", default: "'neutral'", description: 'Cor de fundo.' },
    { name: 'size', type: '16 a 128', default: '32', description: 'Diâmetro em pixels, entre valores fixos.' },
    { name: 'shape', type: "'circular' | 'square'", default: "'circular'", description: 'Formato.' },
    { name: 'badge', type: 'Slot', default: '—', description: 'Selo de presença.' },
    { name: 'active', type: "'active' | 'inactive' | 'unset'", default: "'unset'", description: 'Destaca atividade em andamento.' },
    { name: 'activeAppearance', type: "'ring' | 'shadow' | 'ring-shadow'", default: "'ring'", description: 'Como o estado ativo aparece.' },
    { name: 'icon', type: 'Slot', default: 'pessoa', description: 'Ícone quando não há nome nem foto.' },
  ]),
}

export default doc
