import { UserOutlined } from '@ant-design/icons'
import { Avatar, Badge, type AvatarProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { avatarArt } from '../art'
import { example, icons, lines, sizeControl } from '../kit'

const people = ['AL', 'BR', 'CM', 'DS', 'EP']

const props = (v: Values): AvatarProps => ({
  size: v.size as AvatarProps['size'],
  shape: v.shape as AvatarProps['shape'],
})

function Demo({ values: v }: { values: Values }) {
  if (v.group) {
    return (
      <Avatar.Group {...props(v)} max={{ count: Number(v.max) }}>
        {people.map((p, i) => (
          <Avatar key={p} style={{ background: ['#1677ff', '#722ed1', '#13c2c2', '#d4380d', '#389e0d'][i] }}>
            {p}
          </Avatar>
        ))}
      </Avatar.Group>
    )
  }
  const avatar = (
    <Avatar
      {...props(v)}
      src={v.content === 'image' ? avatarArt : undefined}
      icon={v.content === 'icon' ? <UserOutlined /> : undefined}
      alt="Ana Lima"
      aria-label="Ana Lima"
    >
      {v.content === 'text' ? String(v.text) : undefined}
    </Avatar>
  )
  return v.badge ? <Badge dot color="#52c41a">{avatar}</Badge> : avatar
}

const doc: ComponentDoc = {
  controls: [
    choice('content', 'Conteúdo', 'text', [
      ['text', 'Letras', 'Iniciais, quando não há foto.'],
      ['icon', 'Ícone'],
      ['image', 'Imagem'],
    ], { prop: false }),
    txt('text', 'Letras', 'AL', { prop: 'children' }),
    sizeControl(),
    choice('shape', 'Formato', 'circle', [
      ['circle', 'Círculo', 'Pessoas.'],
      ['square', 'Quadrado', 'Empresas, projetos e coisas.'],
    ]),
    bool('badge', 'Indicador', false, { prop: 'Badge' }),
    bool('group', 'Grupo', false, { prop: 'Avatar.Group' }),
    range('max', 'Visíveis no grupo', 3, [1, 5, 1], { prop: 'max.count' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Representa uma pessoa ou uma coisa por imagem, ícone ou letras.</>}
      sections={[
        {
          title: 'Nome junto',
          good: { caption: 'Foto e nome, para ninguém adivinhar.', node: <span className="row"><Avatar>AL</Avatar> Ana Lima</span> },
          bad: { caption: 'Só iniciais podem ser de várias pessoas.', node: <span className="row"><Avatar>AL</Avatar><Avatar>AL</Avatar></span> },
        },
      ]}
      tips={['Textos longos encolhem para caber; prefira duas letras.', 'Imagem com alt; se ela falhar, o ícone ou as letras entram no lugar.']}
    />
  ),
  code: (v) => {
    const common = [str('size', v.size, 'medium'), str('shape', v.shape, 'circle')]
    if (v.group) {
      return example({
        imports: ['Avatar'],
        body: jsx('Avatar.Group', [line(`max={{ count: ${v.max} }}`, 'max'), ...common], lines('<Avatar>AL</Avatar>', '<Avatar>BR</Avatar>', '<Avatar>CM</Avatar>', '<Avatar>DS</Avatar>')),
      })
    }
    const avatar = jsx(
      'Avatar',
      [
        ...common,
        v.content === 'image' && { key: 'content', text: 'src="/fotos/ana.jpg"' },
        v.content === 'icon' && { key: 'content', text: 'icon={<UserOutlined />}' },
        line('alt="Ana Lima"'),
      ],
      v.content === 'text' ? [line(String(v.text).replace(/[<>{}&]/g, ''), 'text')] : undefined,
    )
    return example({
      imports: v.badge ? ['Avatar', 'Badge'] : ['Avatar'],
      extraImports: [icons(v.content === 'icon' && 'UserOutlined')],
      body: v.badge ? [line('<Badge dot color="#52c41a">', 'badge'), ...avatar.map((l) => ({ ...l, text: `  ${l.text}` })), line('</Badge>', 'badge')] : avatar,
    })
  },
  props: propTable<AvatarProps>()([
    { name: 'src', type: 'string | ReactNode', default: '—', description: 'Imagem.' },
    { name: 'alt', type: 'string', default: '—', description: 'Texto alternativo da imagem.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone.' },
    { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Formato.' },
    { name: 'size', type: "number | 'small' | 'medium' | 'large' | objeto", default: "'medium'", description: 'Tamanho, também por corte de tela.' },
    { name: 'gap', type: 'number', default: '4', description: 'Folga das letras nas laterais.' },
    { name: 'onError', type: '() => boolean', default: '—', description: 'A imagem não carregou.' },
  ]),
}

export default doc
