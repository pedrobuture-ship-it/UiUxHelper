import { IconButton, type IconButtonProps } from '@primer/react'
import { HeartIcon, KebabHorizontalIcon, TrashIcon } from '@primer/octicons-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const glyphs = { heart: HeartIcon, trash: TrashIcon, kebab: KebabHorizontalIcon }
const names: Record<string, string> = { heart: 'HeartIcon', trash: 'TrashIcon', kebab: 'KebabHorizontalIcon' }

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'default', { default: 'A ação comum.', primary: 'A principal da área.', invisible: 'Sem fundo, em barras e listas.', danger: 'Apaga ou não tem volta.' }),
    txt('label', 'Nome acessível', 'Favoritar', { prop: 'aria-label', hint: 'Lido por leitores de tela e mostrado na dica.' }),
    choice('icon', 'Ícone', 'heart', [['heart', 'Coração'], ['trash', 'Lixeira'], ['kebab', 'Mais']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <IconButton
      icon={glyphs[values.icon as keyof typeof glyphs]}
      aria-label={String(values.label)}
      variant={values.variant as IconButtonProps['variant']}
      size={values.size as IconButtonProps['size']}
      loading={values.loading as boolean}
      disabled={values.disabled as boolean}
    />
  ),
  Sample: ({ option }) => <IconButton icon={HeartIcon} aria-label={option} variant={option as IconButtonProps['variant']} unsafeDisableTooltip />,
  Usage: () => <Usage intro="Botão só com ícone, para ações muito conhecidas ou espaço curto. O aria-label é obrigatório e vira a dica." tips={['Na dúvida sobre o que o ícone significa, use Button com texto.', 'O nome descreve a ação, não o desenho: "Favoritar", não "Coração".']} />,
  code: (v) => {
    const icon = names[String(v.icon)]
    return example({
      imports: ['IconButton'],
      extraImports: [{ key: 'icon', text: `import { ${icon} } from '@primer/octicons-react'` }],
      body: jsx('IconButton', [{ key: 'icon', text: `icon={${icon}}` }, str('label', v.label, undefined, 'aria-label'), str('variant', v.variant, 'default'), str('size', v.size, 'medium'), flag('loading', v.loading), flag('disabled', v.disabled)]),
    })
  },
  props: propTable<IconButtonProps>()([
    { name: 'icon', type: 'ícone', default: 'obrigatório', description: 'O desenho.' },
    { name: 'aria-label', type: 'string', default: 'obrigatório', description: 'Nome da ação.' },
    { name: 'variant', type: "'default' | 'primary' | 'invisible' | 'danger'", default: "'default'", description: 'Ênfase.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'tooltipDirection', type: "'n' | 's' | 'e' | 'w' | …", default: "'s'", description: 'Onde a dica abre.' },
    { name: 'keybindingHint', type: 'string', default: '—', description: 'Atalho mostrado na dica.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Mostra o spinner.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
