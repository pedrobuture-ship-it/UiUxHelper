import { Avatar, AvatarGroup, Badge, type AvatarProps } from 'tdesign-react'
import { UserIcon } from 'tdesign-icons-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example, icons, lines, sizeControl, sizeDoc } from '../kit'

const PEOPLE = ['AL', 'BR', 'CS', 'DA', 'EP', 'FN']

function Demo({ values: v }: { values: Values }) {
  const shared = { shape: v.shape as AvatarProps['shape'], size: v.size as string }
  if (v.group) {
    return (
      <AvatarGroup key={`${v.max}-${v.cascading}`} max={Number(v.max)} size={shared.size} cascading={v.cascading as 'right-up'}>
        {PEOPLE.map((name) => (
          <Avatar key={name} shape={shared.shape} alt={name}>
            {name}
          </Avatar>
        ))}
      </AvatarGroup>
    )
  }
  const avatar =
    v.content === 'image' ? (
      <Avatar {...shared} image={picture('#d9e1ff', '#0052d9', 80, 80)} alt="Paisagem" />
    ) : v.content === 'icon' ? (
      <Avatar {...shared} icon={<UserIcon />} alt="Pessoa" />
    ) : (
      <Avatar {...shared}>AL</Avatar>
    )
  return v.badge ? <Badge count={3}>{avatar}</Badge> : avatar
}

const doc: ComponentDoc = {
  controls: [
    choice('content', 'Conteúdo', 'text', [['text', 'Letras'], ['icon', 'Ícone'], ['image', 'Imagem']], { prop: false }),
    choice('shape', 'Forma', 'circle', [['circle', 'Círculo'], ['round', 'Cantos redondos']], { prop: 'shape' }),
    sizeControl(),
    bool('badge', 'Com contador', false, { hint: 'Um Badge em volta.' }),
    bool('group', 'Em grupo', false, { hint: 'AvatarGroup.' }),
    range('max', 'Visíveis no grupo', 4, [2, 6, 1], { prop: 'max' }),
    choice('cascading', 'Quem fica por cima', 'right-up', [['right-up', 'O da direita'], ['left-up', 'O da esquerda']], { prop: 'cascading' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Avatar <b>identifica uma pessoa, um site ou um projeto</b> com foto, ícone ou poucas letras.</>}
      sections={[
        {
          title: 'Poucas letras',
          good: { caption: 'Duas iniciais continuam legíveis.', node: <Avatar size="large">AL</Avatar> },
          bad: { caption: 'O nome inteiro não cabe no círculo.', node: <Avatar size="large">Ana Luiza</Avatar> },
        },
        {
          title: 'Grupo com limite',
          good: { caption: 'Os primeiros e um resumo do resto.', node: <AvatarGroup max={3}>{PEOPLE.map((n) => <Avatar key={n}>{n}</Avatar>)}</AvatarGroup> },
          bad: { caption: 'Todos em fila: o grupo vira um borrão.', node: <AvatarGroup>{[...PEOPLE, 'GM', 'HO', 'IV'].map((n) => <Avatar key={n}>{n}</Avatar>)}</AvatarGroup> },
        },
      ]}
      tips={['Numa lista de pessoas, combine o avatar com nome e informação em texto.', 'Se houver uma ação para o grupo, ponha um botão junto dele, não embaixo.']}
    />
  ),
  code: (v) => {
    const attrs = [str('shape', v.shape, 'circle'), str('size', v.size, 'medium')]
    if (v.group) {
      return example({
        imports: ['Avatar', 'AvatarGroup'],
        setup: lines("const people = ['AL', 'BR', 'CS', 'DA', 'EP', 'FN']"),
        body: jsx(
          'AvatarGroup',
          [line(`max={${v.max}}`, 'max'), str('cascading', v.cascading, 'right-up'), str('size', v.size, 'medium')],
          lines('{people.map((name) => (', [`  <Avatar key={name}${v.shape === 'round' ? ' shape="round"' : ''}>{name}</Avatar>`, 'shape'], '))}'),
        ),
      })
    }
    const extra =
      v.content === 'image'
        ? [line('image="/fotos/ana.jpg"', 'content'), line('alt="Ana Lima"')]
        : v.content === 'icon'
          ? [line('icon={<UserIcon />}', 'content'), line('alt="Pessoa"')]
          : []
    const avatar = jsx('Avatar', [...extra, ...attrs], v.content === 'text' ? [line('AL', 'content')] : undefined)
    return example({
      imports: v.badge ? ['Avatar', 'Badge'] : ['Avatar'],
      extraImports: [icons(v.content === 'icon' && 'UserIcon')],
      body: v.badge ? jsx('Badge', [raw('badge', true, 'count={3}')], avatar) : avatar,
    })
  },
  props: propTable<AvatarProps>()([
    { name: 'image', type: 'string', default: "''", description: 'Endereço da foto.' },
    { name: 'alt', type: 'string', default: "''", description: 'Descrição da imagem.' },
    { name: 'icon', type: 'TElement', default: '—', description: 'Ícone no lugar da foto.' },
    { name: 'children', type: 'TNode', default: '—', description: 'Letras.' },
    { name: 'shape', type: "'circle' | 'round'", default: "'circle'", description: 'Forma.' },
    sizeDoc,
    { name: 'hideOnLoadFailed', type: 'boolean', default: 'false', description: 'Esconde a imagem quebrada.' },
    { name: 'imageProps', type: 'ImageProps', default: '—', description: 'Repassado ao Image.' },
    { name: 'onError', type: '(context) => void', default: '—', description: 'A imagem não carregou.' },
  ]),
}

export default doc
