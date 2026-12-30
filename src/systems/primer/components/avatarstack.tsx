import { Avatar, AvatarStack } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'
import { people } from '../../media'

type Props = ComponentProps<typeof AvatarStack>

const doc: ComponentDoc = {
  controls: [
    range('count', 'Pessoas', 4, [1, 5, 1], { prop: false }),
    range('size', 'Tamanho', 32, [16, 64, 4]),
    choice('variant', 'Sobreposição', 'cascade', [['cascade', 'Em cascata'], ['stack', 'Pilha']]),
    bool('alignRight', 'Alinhar à direita'),
    bool('disableExpand', 'Sem abrir ao passar o mouse'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 200, display: 'flex', justifyContent: values.alignRight ? 'flex-end' : 'flex-start' }}>
      <AvatarStack size={Number(values.size)} variant={values.variant as Props['variant']} alignRight={values.alignRight as boolean} disableExpand={values.disableExpand as boolean}>
        {people.slice(0, Number(values.count)).map((person) => (
          <Avatar key={person.name} src={person.src} alt={person.name} />
        ))}
      </AvatarStack>
    </div>
  ),
  Usage: () => <Usage intro="Várias pessoas num espaço pequeno: participantes, revisores, autores de um commit." tips={['Os primeiros são os que aparecem: ordene por relevância.']} />,
  code: (v) =>
    example({
      imports: ['Avatar', 'AvatarStack'],
      body: jsx('AvatarStack', [num('size', v.size, 20), str('variant', v.variant, 'cascade'), flag('alignRight', v.alignRight), flag('disableExpand', v.disableExpand)], people.slice(0, Number(v.count)).map((p) => line(`<Avatar src="/avatares/${p.name.toLowerCase()}.png" alt="${p.name}" />`, 'count'))),
    }),
  props: propTable<Props>()([
    { name: 'size', type: 'number | responsivo', default: '—', description: 'Tamanho dos avatares.' },
    { name: 'variant', type: "'cascade' | 'stack'", default: "'cascade'", description: 'Forma de sobrepor.' },
    { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Formato.' },
    { name: 'alignRight', type: 'boolean', default: 'false', description: 'Cresce para a esquerda.' },
    { name: 'disableExpand', type: 'boolean', default: 'false', description: 'Não abre no hover.' },
  ]),
}
export default doc
