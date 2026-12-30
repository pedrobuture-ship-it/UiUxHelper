import { Icon } from '@astryxdesign/core/Icon'
import { Token, type TokenProps } from '@astryxdesign/core/Token'
import { Tag } from 'lucide-react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, type Size } from '../kit'

const colors = ['default', 'red', 'orange', 'yellow', 'green', 'teal', 'cyan', 'blue', 'purple', 'pink', 'gray'] as const

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Em revisão'),
    select('color', 'Cor', 'blue', colors.map((c) => [c, c] as [string, string])),
    sizes(),
    bool('icon', 'Ícone'),
    bool('onRemove', 'Removível'),
    bool('onClick', 'Clicável'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Token
      label={String(values.label)}
      color={values.color as TokenProps['color']}
      size={values.size as Size}
      icon={values.icon ? <Icon icon={Tag} size="xsm" /> : undefined}
      onRemove={values.onRemove ? () => {} : undefined}
      onClick={values.onClick ? () => {} : undefined}
      isDisabled={values.isDisabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Token representa um <b>dado curto ligado a algo</b>: etiqueta, categoria, filtro ou escolha removível.</>}
      sections={[
        {
          title: 'Poucas cores',
          good: { caption: 'Duas cores com significado.', node: <div className="row"><Token label="Ativo" color="green" /><Token label="Bloqueado" color="red" /></div> },
          bad: { caption: 'Arco-íris sem critério não se lê.', node: <div className="row">{(['red', 'yellow', 'teal', 'purple', 'pink'] as const).map((c) => <Token key={c} label={c} color={c} />)}</div> },
        },
      ]}
      tips={['Ação principal ou navegação é Button ou Link.', 'Uma a três palavras.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Token', ...(v.icon ? ['Icon'] : [])],
      extraImports: [!!v.icon && lucide('Tag')],
      body: jsx('Token', [
        str('label', v.label),
        str('color', v.color, 'default'),
        str('size', v.size, 'md'),
        flag('icon', v.icon, 'icon={<Icon icon={Tag} size="xsm" />}'),
        flag('onRemove', v.onRemove, 'onRemove={() => {}}'),
        flag('onClick', v.onClick, 'onClick={() => {}}'),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<TokenProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Texto.' },
    { name: 'color', type: colors.map((c) => `'${c}'`).join(' | '), default: "'default'", description: 'Cor.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Antes do texto.' },
    { name: 'onRemove', type: '(e) => void', default: '—', description: 'Botão de remover.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Torna clicável.' },
    { name: 'href', type: 'string', default: '—', description: 'Torna link.' },
    { name: 'description', type: 'string', default: '—', description: 'Descrição acessível.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
