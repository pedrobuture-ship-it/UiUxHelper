import { CheckTag, Tag, type TagProps } from 'tdesign-react'
import { DiscountIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons, sizeControl, sizeDoc, themeControl, type Theme } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(true)
  const [on, setOn] = useState(true)
  if (v.check) {
    return (
      <CheckTag checked={on} onChange={setOn} size={v.size as TagProps['size']} disabled={v.disabled as boolean}>
        {String(v.label)}
      </CheckTag>
    )
  }
  if (!open) return <CheckTag onChange={() => setOpen(true)}>Trazer de volta</CheckTag>
  return (
    <Tag
      theme={v.theme as Theme}
      variant={v.variant as TagProps['variant']}
      shape={v.shape as TagProps['shape']}
      size={v.size as TagProps['size']}
      icon={v.icon ? <DiscountIcon /> : undefined}
      closable={v.closable as boolean}
      onClose={() => setOpen(false)}
      maxWidth={v.truncate ? 80 : undefined}
      disabled={v.disabled as boolean}
    >
      {String(v.label)}
    </Tag>
  )
}

const doc: ComponentDoc = {
  controls: [
    themeControl('primary'),
    choice('variant', 'Variante', 'dark', [['dark', 'Cheia'], ['light', 'Clara'], ['outline', 'Contorno'], ['light-outline', 'Clara com contorno']], { prop: 'variant' }),
    txt('label', 'Texto', 'Novidade', { prop: 'children' }),
    choice('shape', 'Forma', 'square', [['square', 'Reta'], ['round', 'Cápsula'], ['mark', 'Marcador']], { prop: 'shape' }),
    sizeControl(),
    bool('icon', 'Ícone', false, { prop: 'icon' }),
    bool('closable', 'Removível', false, { prop: 'closable' }),
    bool('truncate', 'Largura máxima de 80', false, { prop: 'maxWidth' }),
    bool('check', 'Marcável', false, { prop: false, hint: 'CheckTag: liga e desliga, como um filtro.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.closable}-${values.check}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Tag <b>marca características de um conteúdo</b> com palavras-chave.</>}
      sections={[
        {
          title: 'Curtas e poucas',
          good: { caption: 'Três etiquetas de uma ou duas palavras.', node: <span className="row">{['Design', 'Guia', 'Novo'].map((t) => <Tag key={t} variant="light" theme="primary">{t}</Tag>)}</span> },
          bad: { caption: 'Muitas e compridas: ninguém acha nada.', node: <span className="row">{['Documento de referência', 'Atualizado recentemente', 'Equipe de produto', 'Para revisão', 'Prioridade alta', 'Trimestre um', 'Publicado no portal'].map((t) => <Tag key={t}>{t}</Tag>)}</span> },
        },
      ]}
      tips={['A diretriz pede de 2 a 6 caracteres por etiqueta (em chinês); em português, prefira uma ou duas palavras.', 'De 3 a 5 etiquetas por item bastam.', 'A etiqueta não deve parecer texto comum nem botão.']}
    />
  ),
  code: (v) => {
    if (v.check) {
      return example({
        imports: ['CheckTag'],
        body: jsx('CheckTag', [line('defaultChecked', 'check'), str('size', v.size, 'medium'), flag('disabled', v.disabled)], [text('label', v.label)]),
      })
    }
    return example({
      imports: ['Tag'],
      extraImports: [icons(!!v.icon && 'DiscountIcon')],
      body: jsx(
        'Tag',
        [
          str('theme', v.theme, 'default'),
          str('variant', v.variant, 'dark'),
          str('shape', v.shape, 'square'),
          str('size', v.size, 'medium'),
          raw('icon', v.icon, 'icon={<DiscountIcon />}'),
          flag('closable', v.closable),
          raw('truncate', v.truncate, 'maxWidth={80}'),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    })
  },
  props: propTable<TagProps>()([
    { name: 'theme', type: "'default' | 'primary' | 'warning' | 'danger' | 'success'", default: "'default'", description: 'Cor conforme o sentido.' },
    { name: 'variant', type: "'dark' | 'light' | 'outline' | 'light-outline'", default: "'dark'", description: 'Peso visual.' },
    { name: 'shape', type: "'square' | 'round' | 'mark'", default: "'square'", description: 'Forma.' },
    sizeDoc,
    { name: 'icon', type: 'TElement', default: '—', description: 'Ícone antes do texto.' },
    { name: 'closable', type: 'boolean', default: 'false', description: 'Botão de remover.' },
    { name: 'maxWidth', type: 'string | number', default: '—', description: 'Corta o texto com reticências.' },
    { name: 'color', type: 'string', default: "''", description: 'Cor própria.' },
    disabledDoc,
    { name: 'onClose', type: '(context) => void', default: '—', description: 'Clicou em remover.' },
    { name: 'onClick', type: '(context) => void', default: '—', description: 'Clicou.' },
  ]),
}

export default doc
