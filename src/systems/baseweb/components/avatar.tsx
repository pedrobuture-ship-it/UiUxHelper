import { Avatar, type AvatarProps } from 'baseui/avatar'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import { people } from '../../media'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('name', 'Nome', 'Ana Souza'),
    bool('src', 'Foto'),
    choice('size', 'Tamanho', 'scale1000', [['scale800', 'P'], ['scale1000', 'M'], ['scale1400', 'G'], ['scale2400', 'GG']]),
  ],
  Preview: ({ values }) => <Avatar name={String(values.name)} size={String(values.size)} src={values.src ? people[0].src : undefined} />,
  Usage: () => (
    <Usage
      intro="Avatar representa uma pessoa ou conta. Sem foto, mostra as iniciais do nome."
      tips={['Sempre informe name: ele vira o texto alternativo.', 'O tamanho aceita a escala do tema (scale1000) ou um valor CSS.']}
    />
  ),
  code: (v) =>
    example({
      from: 'avatar',
      imports: ['Avatar'],
      body: jsx('Avatar', [str('name', v.name), str('size', v.size, 'scale1000'), flag('src', v.src, 'src="/foto.jpg"')]),
    }),
  props: propTable<AvatarProps>()([
    { name: 'name', type: 'string', default: '—', description: 'Nome e texto alternativo.' },
    { name: 'src', type: 'string', default: '—', description: 'Endereço da foto.' },
    { name: 'initials', type: 'string', default: 'do nome', description: 'Força as letras.' },
    { name: 'size', type: 'string', default: "'scale1000'", description: 'Escala do tema ou CSS.' },
  ]),
}
export default doc
