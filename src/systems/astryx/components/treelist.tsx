import { Icon } from '@astryxdesign/core/Icon'
import { TreeList, type TreeListItemData, type TreeListProps } from '@astryxdesign/core/TreeList'
import { File, Folder } from 'lucide-react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const tree = (icons: boolean): TreeListItemData[] => {
  const folder = icons ? <Icon icon={Folder} size="sm" /> : undefined
  const file = icons ? <Icon icon={File} size="sm" /> : undefined
  return [
    {
      id: 'src',
      label: 'src',
      startContent: folder,
      isExpanded: true,
      children: [
        { id: 'comp', label: 'componentes', startContent: folder, children: [{ id: 'btn', label: 'botao.tsx', startContent: file }] },
        { id: 'app', label: 'app.tsx', startContent: file },
      ],
    },
    { id: 'pkg', label: 'package.json', startContent: file },
  ]
}

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Arquivos'),
    choice('variant', 'Guias', 'lineGuides', [['lineGuides', 'Com linhas'], ['noGuides', 'Sem linhas']]),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    bool('icons', 'Ícones', true, { prop: 'items[].startContent' }),
  ],
  Preview: ({ values }) => (
    <div className="ax-narrow">
      <TreeList items={tree(values.icons as boolean)} header={String(values.header) || undefined} variant={values.variant as TreeListProps['variant']} density={values.density as TreeListProps['density']} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>TreeList mostra <b>uma hierarquia que abre e fecha</b>: arquivos, categorias aninhadas.</>}
      sections={[
        {
          title: 'Profundidade',
          good: { caption: 'Dois ou três níveis, com nomes claros.', node: <TreeList items={[{ id: 'a', label: 'Móveis', isExpanded: true, children: [{ id: 'b', label: 'Cadeiras' }] }]} /> },
          bad: { caption: 'Dados sem hierarquia são uma List.', node: <TreeList items={[{ id: 'c', label: 'Ana' }, { id: 'd', label: 'Bruno' }, { id: 'e', label: 'Carla' }]} /> },
        },
      ]}
      tips={['Evite mais de quatro ou cinco níveis.', 'Deixe abertos os ramos principais.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TreeList'],
      extraImports: ['', 'const itens = [', "  { id: 'src', label: 'src', isExpanded: true, children: [{ id: 'app', label: 'app.tsx' }] },", "  { id: 'pkg', label: 'package.json' },", ']'],
      body: jsx('TreeList', [line('items={itens}'), str('header', v.header, ''), str('variant', v.variant, 'lineGuides'), str('density', v.density, 'balanced')]),
    }),
  props: propTable<TreeListProps>()([
    { name: 'items', type: 'TreeListItemData[]', default: '—', description: 'id, label, children, isExpanded, startContent…' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Altura.' },
    { name: 'variant', type: "'lineGuides' | 'noGuides'", default: "'lineGuides'", description: 'Linhas de ligação.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título.' },
  ]),
}

export default doc
