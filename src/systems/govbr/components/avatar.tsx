import { BrAvatar, type BrAvatarProps } from '@govbr-ds/react-components'
import { jsx, propTable, str } from '../../code'
import { choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

// Retrato desenhado aqui mesmo, para o exemplo não depender de foto de ninguém.
const portrait = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#2670e8"/><circle cx="32" cy="25" r="12" fill="#f8dfca"/><path d="M8 64c2-16 12-23 24-23s22 7 24 23Z" fill="#f8dfca"/></svg>')}`

const types = {
  letter: 'A inicial do nome: quando não há foto.',
  icon: 'Um ícone genérico, para pessoa não identificada ou um sistema.',
  image: 'A foto, quando a pessoa forneceu uma.',
}

const toProps = (v: Values): BrAvatarProps => ({
  type: v.type as BrAvatarProps['type'],
  size: v.size === 'small' ? undefined : (v.size as BrAvatarProps['size']),
  title: String(v.title),
  src: v.type === 'letter' ? String(v.title).charAt(0).toUpperCase() : v.type === 'icon' ? 'user' : portrait,
})

const src = (v: Values) => (v.type === 'letter' ? String(v.title).charAt(0).toUpperCase() : v.type === 'icon' ? 'user' : '/fotos/maria.jpg')

const doc: ComponentDoc = {
  controls: [
    variant('type', 'Tipo', 'letter', types),
    txt('title', 'Nome', 'Maria Exemplo', { prop: 'title' }),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
  ],
  Preview: ({ values }) => <BrAvatar {...toProps(values)} />,
  Sample: ({ values, option }) => <BrAvatar {...toProps({ ...values, type: option, size: 'small' })} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Avatar representa <b>quem</b>: a pessoa conectada, o autor de uma mensagem, um atendente.
        </>
      }
      sections={[
        {
          title: 'Nome junto',
          good: {
            caption: 'O avatar acompanha o nome.',
            node: (
              <div className="row">
                <BrAvatar type="letter" src="M" title="Maria Exemplo" /> Maria Exemplo
              </div>
            ),
          },
          bad: {
            caption: 'Só iniciais não identificam ninguém.',
            node: (
              <div className="row">
                <BrAvatar type="letter" src="M" title="Maria" />
                <BrAvatar type="letter" src="M" title="Marcos" />
              </div>
            ),
          },
        },
      ]}
      tips={['Preencha title com o nome: é o que aparece ao passar o mouse.', 'A cor padrão da letra tem pouco contraste (é a da biblioteca): deixe o nome escrito ao lado.', 'Não exija foto para usar um serviço.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrAvatar'],
      body: jsx('BrAvatar', [str('type', v.type), str('src', src(v), undefined, 'src'), str('title', v.title), str('size', v.size, 'small')]),
    }),
  props: propTable<BrAvatarProps>()([
    { name: 'type', type: "'letter' | 'icon' | 'image'", default: '—', description: 'O que aparece dentro do círculo.' },
    { name: 'src', type: 'string', default: "''", description: 'A letra, o nome do ícone ou o endereço da imagem, conforme o tipo.' },
    { name: 'title', type: 'string', default: '—', description: 'Nome da pessoa.' },
    { name: 'size', type: "'medium' | 'large'", default: '— (pequeno)', description: 'Tamanho.' },
  ]),
}

export default doc
