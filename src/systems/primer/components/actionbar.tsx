import { ActionBar } from '@primer/react'
import { BoldIcon, CodeIcon, ItalicIcon, LinkIcon, ListUnorderedIcon, QuoteIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof ActionBar>

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    choice('gap', 'Espaço', 'condensed', [['none', 'Nenhum'], ['condensed', 'Pequeno']]),
    bool('flush', 'Sem margem lateral'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(360px, 100%)' }}>
      <ActionBar aria-label="Formatação" size={values.size as Props['size']} gap={values.gap as Props['gap']} flush={values.flush as boolean}>
        <ActionBar.IconButton icon={BoldIcon} aria-label="Negrito" />
        <ActionBar.IconButton icon={ItalicIcon} aria-label="Itálico" />
        <ActionBar.IconButton icon={CodeIcon} aria-label="Código" />
        <ActionBar.Divider />
        <ActionBar.IconButton icon={LinkIcon} aria-label="Link" />
        <ActionBar.IconButton icon={QuoteIcon} aria-label="Citação" />
        <ActionBar.IconButton icon={ListUnorderedIcon} aria-label="Lista" />
      </ActionBar>
    </div>
  ),
  Usage: () => <Usage intro="Barra de ações com ícones que recolhe o que não couber num menu." tips={['Ordene por uso: os últimos são os primeiros a sumir.', 'Separe grupos com Divider.']} />,
  code: (v) =>
    example({
      imports: ['ActionBar'],
      extraImports: [{ text: "import { BoldIcon, LinkIcon } from '@primer/octicons-react'" }],
      body: jsx('ActionBar', [{ text: 'aria-label="Formatação"' }, str('size', v.size, 'medium'), str('gap', v.gap, 'condensed'), v.flush ? { key: 'flush', text: 'flush' } : false], [
        line('<ActionBar.IconButton icon={BoldIcon} aria-label="Negrito" />'),
        line('<ActionBar.Divider />'),
        line('<ActionBar.IconButton icon={LinkIcon} aria-label="Link" />'),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da barra.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho dos botões.' },
    { name: 'gap', type: "'none' | 'condensed'", default: "'condensed'", description: 'Espaço entre itens.' },
    { name: 'flush', type: 'boolean', default: 'false', description: 'Encosta nas bordas.' },
  ]),
}
export default doc
