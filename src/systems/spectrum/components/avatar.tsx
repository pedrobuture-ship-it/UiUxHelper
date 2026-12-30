import { Avatar, type AvatarProps } from '@react-spectrum/s2'
import { bool, choice, txt } from '../../controls'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

const toProps = (v: Values): AvatarProps => ({
  alt: String(v.alt),
  src: v.image ? art(1, 'MS') : undefined,
  size: Number(v.size) as AvatarProps['size'],
  isOverBackground: v.isOverBackground as boolean,
})

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', '48', [['16', '16'], ['24', '24'], ['32', '32'], ['48', '48'], ['64', '64'], ['112', '112']]),
    txt('alt', 'Texto alternativo', 'Marina Souza', { hint: 'Vazio se o nome já aparece ao lado.' }),
    bool('image', 'Com imagem', true, { prop: 'src', hint: 'Sem imagem, mostra a figura padrão.' }),
    bool('isOverBackground', 'Sobre fundo colorido', false, { hint: 'Ganha um contorno para se destacar.' }),
  ],
  Preview: ({ values }) => (
    <div style={{ background: values.isOverBackground ? '#2b4f9e' : undefined, padding: 24, borderRadius: 12 }}>
      <Avatar {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Avatar <b>representa uma pessoa ou organização</b> por foto ou figura.
        </>
      }
      sections={[
        {
          title: 'Nome',
          good: {
            caption: 'Ao lado do nome, o avatar é enfeite: alt vazio.',
            node: (
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Avatar src={art(2, 'JL')} alt="" size={32} /> João Lima
              </span>
            ),
          },
          bad: { caption: 'Sozinho e sem texto alternativo, ninguém sabe quem é.', node: <Avatar src={art(2, 'JL')} alt="" size={32} /> },
        },
      ]}
      tips={['Quando não há foto, o Spectrum sugere uma figura em degradê ou as iniciais (para nomes em alfabeto latino).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Avatar'],
      body: jsx('Avatar', [
        v.alt ? str('alt', v.alt) : line('alt=""', 'alt'),
        !!v.image && line('src="/fotos/marina.jpg"', 'image'),
        raw('size', v.size !== '24', `size={${v.size}}`),
        flag('isOverBackground', v.isOverBackground),
      ]),
    }),
  props: propTable<AvatarProps>()([
    { name: 'src', type: 'string', default: '—', description: 'Endereço da imagem.' },
    { name: 'alt', type: 'string', default: '—', description: 'Descrição; vazio se for só enfeite.' },
    { name: 'size', type: 'number', default: '24', description: 'Lado em pontos.' },
    { name: 'isOverBackground', type: 'boolean', default: 'false', description: 'Contorno para fundo colorido.' },
  ]),
}

export default doc
