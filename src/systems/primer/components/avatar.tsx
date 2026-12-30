import { Avatar } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'
import { people } from '../../media'

const doc: ComponentDoc = {
  controls: [
    range('size', 'Tamanho', 48, [16, 96, 4]),
    bool('square', 'Quadrado', false, { hint: 'Para organizações, bots e apps; pessoas são redondas.' }),
  ],
  Preview: ({ values }) => <Avatar src={people[0].src} alt="Ana" size={Number(values.size)} square={values.square as boolean} />,
  Usage: () => <Usage intro="A imagem de uma pessoa (redonda) ou de uma organização (quadrada)." tips={['Se o nome está ao lado, use alt vazio para não repetir.', 'Vários juntos: AvatarStack.']} />,
  code: (v) =>
    example({
      imports: ['Avatar'],
      body: jsx('Avatar', [{ text: 'src="/avatares/ana.png"' }, { text: 'alt="Ana"' }, num('size', v.size, 20), flag('square', v.square)]),
    }),
  props: propTable<ComponentProps<typeof Avatar>>()([
    { name: 'src', type: 'string', default: 'obrigatório', description: 'Imagem.' },
    { name: 'alt', type: 'string', default: "''", description: 'Texto alternativo.' },
    { name: 'size', type: 'number | responsivo', default: '20', description: 'Lado em pixels.' },
    { name: 'square', type: 'boolean', default: 'false', description: 'Cantos arredondados em vez de círculo.' },
  ]),
}
export default doc
