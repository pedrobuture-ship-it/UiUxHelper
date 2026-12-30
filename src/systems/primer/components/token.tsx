import { Token } from '@primer/react'
import { PersonIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

type Props = ComponentProps<typeof Token>

function Demo({ values }: { values: Values }) {
  const [gone, setGone] = useState(false)
  if (gone) return <button type="button" onClick={() => setGone(false)}>Devolver o token</button>
  return (
    <Token
      text={String(values.label)}
      size={values.size as 'small' | 'medium' | 'large' | 'xlarge'}
      leadingVisual={values.icon ? PersonIcon : undefined}
      isSelected={values.selected as boolean}
      onRemove={values.removable ? () => setGone(true) : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'ana', { prop: 'text' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G'], ['xlarge', 'GG']]),
    bool('icon', 'Ícone', true, { prop: 'leadingVisual' }),
    bool('removable', 'Pode remover', true, { prop: 'onRemove' }),
    bool('selected', 'Selecionado', false, { prop: 'isSelected' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Representa um item escolhido: pessoa, filtro, etiqueta. Pode ser removido." tips={['Só mostre o X se remover for possível.', 'Para metadado fixo, use Label.']} />,
  code: (v) =>
    example({
      imports: ['Token'],
      extraImports: [icons('icon', v.icon, 'PersonIcon')],
      body: jsx('Token', [str('label', v.label, undefined, 'text'), str('size', v.size, 'medium'), !!v.icon && { key: 'icon', text: 'leadingVisual={PersonIcon}' }, !!v.removable && { key: 'removable', text: 'onRemove={() => {}}' }, flag('selected', v.selected, 'isSelected')]),
    }),
  props: propTable<Props>()([
    { name: 'text', type: 'ReactNode', default: 'obrigatório', description: 'Conteúdo.' },
    { name: 'size', type: "'small' | 'medium' | 'large' | 'xlarge'", default: "'medium'", description: 'Tamanho.' },
    { name: 'leadingVisual', type: 'ícone', default: '—', description: 'Antes do texto.' },
    { name: 'onRemove', type: '() => void', default: '—', description: 'Mostra o X e avisa ao remover.' },
    { name: 'isSelected', type: 'boolean', default: 'false', description: 'Estado selecionado.' },
    { name: 'as', type: "'span' | 'a' | 'button'", default: "'span'", description: 'Se é clicável.' },
  ]),
}
export default doc
