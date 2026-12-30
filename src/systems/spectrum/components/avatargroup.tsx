import { Avatar, AvatarGroup, type AvatarGroupProps } from '@react-spectrum/s2'
import { jsx, line, propTable, raw, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

const people = [
  ['Ana Reis', 'AR'],
  ['Bruno Dias', 'BD'],
  ['Clara Nunes', 'CN'],
  ['Davi Rocha', 'DR'],
  ['Elisa Prado', 'EP'],
  ['Fábio Melo', 'FM'],
]

const avatars = (n: number) => people.slice(0, n).map(([name, initials], i) => <Avatar key={name} alt={name} src={art(i, initials)} />)

const toProps = (v: Values): Omit<AvatarGroupProps, 'children'> => ({
  size: Number(v.size) as AvatarGroupProps['size'],
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Equipe do projeto',
})

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', '32', [['16', '16'], ['20', '20'], ['24', '24'], ['28', '28'], ['32', '32'], ['40', '40']]),
    range('count', 'Pessoas', 4, [2, 6, 1], { prop: false }),
    txt('label', 'Rótulo', '12 pessoas na equipe'),
  ],
  Preview: ({ values }) => <AvatarGroup {...toProps(values)}>{avatars(Number(values.count))}</AvatarGroup>,
  Usage: () => (
    <Usage
      intro={
        <>
          AvatarGroup mostra <b>várias pessoas juntas</b>, sobrepostas, com um rótulo opcional.
        </>
      }
      sections={[
        {
          title: 'Quantas mostrar',
          good: {
            caption: 'Poucos rostos e o total no rótulo.',
            node: (
              <AvatarGroup label="+18 pessoas" size={32}>
                {avatars(3)}
              </AvatarGroup>
            ),
          },
          bad: {
            caption: 'Uma fila de miniaturas não informa quem está.',
            node: (
              <AvatarGroup aria-label="Muita gente" size={16}>
                {avatars(6)}
                {avatars(6).map((a) => (
                  <Avatar key={`${a.key}-2`} {...a.props} />
                ))}
              </AvatarGroup>
            ),
          },
        },
      ]}
      tips={['O contorno acompanha o fundo neutro; sobre fundo colorido, deixe como está.', 'Dê um nome ao grupo com label ou aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Avatar', 'AvatarGroup'],
      body: jsx(
        'AvatarGroup',
        [raw('size', v.size !== '24', `size={${v.size}}`), v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Equipe do projeto"' }],
        people.slice(0, Number(v.count)).map(([name]) => line(`<Avatar alt="${name}" src="/fotos/${name.split(' ')[0].toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')}.jpg" />`, 'count')),
      ),
    }),
  props: propTable<AvatarGroupProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os Avatar.' },
    { name: 'label', type: 'string', default: '—', description: 'Texto ao lado.' },
    { name: 'size', type: '16 | 20 | 24 | 28 | 32 | 36 | 40', default: '24', description: 'Tamanho dos avatares.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do grupo sem rótulo visível.' },
  ]),
}

export default doc
