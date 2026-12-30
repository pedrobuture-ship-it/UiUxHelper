import { ActionList } from '@primer/react'
import { CopyIcon, PencilIcon, TrashIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof ActionList>

const rows = [
  { label: 'Editar', detail: 'Muda o título e o texto', icon: PencilIcon },
  { label: 'Duplicar', detail: 'Cria uma cópia', icon: CopyIcon },
  { label: 'Excluir', detail: 'Não dá para desfazer', icon: TrashIcon },
]

function Demo({ values }: { values: Values }) {
  const [chosen, setChosen] = useState<string[]>(['Editar'])
  const selection = values.selection === 'nenhuma' ? undefined : (values.selection as Props['selectionVariant'])
  const pick = (label: string) => setChosen((now) => (selection === 'multiple' ? (now.includes(label) ? now.filter((l) => l !== label) : [...now, label]) : [label]))
  return (
    <div style={{ width: 'min(300px, 100%)' }}>
      <ActionList
        key={String(values.selection)}
        variant={values.variant as Props['variant']}
        selectionVariant={selection}
        showDividers={values.dividers as boolean}
        role={selection ? 'listbox' : undefined}
        aria-label="Ações do item"
      >
        {rows.map((row) => (
          <ActionList.Item
            key={row.label}
            variant={row.label === 'Excluir' && !selection ? 'danger' : 'default'}
            selected={selection ? chosen.includes(row.label) : undefined}
            onSelect={() => pick(row.label)}
          >
            {values.icons ? <ActionList.LeadingVisual><row.icon /></ActionList.LeadingVisual> : null}
            {row.label}
            {values.description ? <ActionList.Description variant="block">{row.detail}</ActionList.Description> : null}
          </ActionList.Item>
        ))}
      </ActionList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('selection', 'Seleção', 'nenhuma', [['nenhuma', 'Nenhuma'], ['single', 'Uma'], ['radio', 'Rádio'], ['multiple', 'Várias']], { prop: 'selectionVariant' }),
    choice('variant', 'Recuo', 'inset', [['inset', 'Com margem'], ['full', 'Borda a borda']]),
    bool('icons', 'Ícones', true, { prop: false }),
    bool('description', 'Descrições', false, { prop: false }),
    bool('dividers', 'Divisórias', false, { prop: 'showDividers' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="A lista de itens clicáveis que está por baixo de menus, painéis de seleção e barras laterais." tips={['Para um menu que abre num botão, use ActionMenu.', 'Para navegação entre páginas, use NavList.', 'Separe o que apaga e marque como danger.']} />,
  code: (v) => {
    const selection = String(v.selection)
    return example({
      imports: ['ActionList'],
      body: jsx('ActionList', [str('selection', selection, 'nenhuma', 'selectionVariant'), str('variant', v.variant, 'inset'), flag('dividers', v.dividers, 'showDividers')], [
        line(`<ActionList.Item${selection !== 'nenhuma' ? ' selected' : ''}>`, 'selection'),
        ...(v.icons ? [line('  <ActionList.LeadingVisual><PencilIcon /></ActionList.LeadingVisual>', 'icons')] : []),
        line('  Editar'),
        ...(v.description ? [line('  <ActionList.Description variant="block">Muda o título</ActionList.Description>', 'description')] : []),
        line('</ActionList.Item>'),
      ]),
      extraImports: [!!v.icons && { key: 'icons', text: "import { PencilIcon } from '@primer/octicons-react'" }],
    })
  },
  props: propTable<Props>()([
    { name: 'selectionVariant', type: "'single' | 'radio' | 'multiple'", default: '—', description: 'Como marcar itens.' },
    { name: 'variant', type: "'inset' | 'horizontal-inset' | 'full'", default: "'inset'", description: 'Margens.' },
    { name: 'showDividers', type: 'boolean', default: 'false', description: 'Linha entre itens.' },
    { name: 'role', type: 'string', default: 'automático', description: "'listbox' ou 'menu' conforme o uso." },
  ]),
}
export default doc
