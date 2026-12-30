import { Avatar, type AvatarProps } from '@patternfly/react-core'
import { UserIcon } from '@patternfly/react-icons'
import { jsx, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import { face } from '../../media'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, icons } from '../kit'

function Demo({ values }: { values: Values }) {
  const name = String(values.alt)
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  const content = String(values.content ?? 'image')
  return (
    <Avatar
      alt={name}
      size={values.size as AvatarProps['size']}
      isBordered={values.isBordered as boolean}
      src={content === 'image' ? face('#0066cc', initials) : undefined}
      initials={content === 'initials' ? initials : undefined}
      color={content === 'image' ? undefined : (values.color as AvatarProps['color'])}
    >
      {content === 'icon' ? <UserIcon /> : undefined}
    </Avatar>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('alt', 'Nome da pessoa', 'Marina Souza', { prop: 'alt' }),
    choice('content', 'Conteúdo', 'image', [['image', 'Imagem'], ['initials', 'Iniciais'], ['icon', 'Ícone']]),
    choice('size', 'Tamanho', 'lg', [['sm', 'P'], ['md', 'M'], ['lg', 'G'], ['xl', 'GG']], { prop: 'size' }),
    choice('color', 'Cor de fundo', 'blue', [['blue', 'Azul'], ['green', 'Verde'], ['orange', 'Laranja'], ['purple', 'Roxo'], ['teal', 'Verde-água'], ['red', 'Vermelho']], { prop: 'color', hint: 'Só vale sem imagem.' }),
    bool('isBordered', 'Com borda', false, { prop: 'isBordered' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A foto ou as iniciais que <b>representam uma pessoa</b>, em geral no menu do usuário.
        </>
      }
      sections={[
        {
          title: 'Identificação',
          good: { caption: 'Com o nome ao lado, a pessoa é reconhecida sem adivinhação.', node: <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Demo values={{ alt: 'Marina Souza', content: 'initials', size: 'md', color: 'purple' }} /> Marina Souza</span> },
          bad: { caption: 'O mesmo ícone para todos não distingue ninguém.', node: <span style={{ display: 'flex', gap: 8 }}><Demo values={{ alt: 'Uma', content: 'icon', size: 'md', color: 'blue' }} /><Demo values={{ alt: 'Duas', content: 'icon', size: 'md', color: 'blue' }} /></span> },
        },
      ]}
      tips={['Preencha o alt com o nome.', 'A borda ajuda sobre fundos parecidos com a imagem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Avatar'],
      extraImports: [icons(v.content === 'icon' && 'UserIcon')],
      body: jsx('Avatar', [
        { text: `alt=${attr(v.alt)}`, key: 'alt' },
        v.content === 'image' && { text: 'src="/fotos/marina.jpg"', key: 'content' },
        v.content === 'initials' && { text: 'initials="MS"', key: 'content' },
        v.content !== 'image' && { text: `color="${v.color}"`, key: 'color' },
        { text: `size="${v.size}"`, key: 'size' },
        !!v.isBordered && { text: 'isBordered', key: 'isBordered' },
      ], v.content === 'icon' ? [{ text: '<UserIcon />', key: 'content' }] : undefined),
    }),
  props: propTable<AvatarProps>()([
    { name: 'alt', type: 'string', default: '—', description: 'Texto alternativo (obrigatório).' },
    { name: 'src', type: 'string', default: '—', description: 'Imagem.' },
    { name: 'initials', type: 'string', default: '—', description: 'Letras quando não há foto.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Ícone ou SVG próprio no lugar da foto.' },
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Tamanho.' },
    { name: 'color', type: "'blue' | 'green' | 'orange' …", default: '—', description: 'Fundo quando não há foto.' },
    { name: 'isBordered', type: 'boolean', default: 'false', description: 'Contorno.' },
  ]),
}

export default doc
