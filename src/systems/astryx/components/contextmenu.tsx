import { ContextMenu, type ContextMenuProps } from '@astryxdesign/core/ContextMenu'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const items = [{ label: 'Abrir', onClick: () => {} }, { label: 'Copiar caminho', onClick: () => {} }, { type: 'divider' as const }, { label: 'Mover para a lixeira', onClick: () => {} }]

/** O clique direito é da demonstração: o menu do site não deve abrir junto. */
const own = (e: React.MouseEvent) => e.stopPropagation()

const doc: ComponentDoc = {
  controls: [
    sizes(),
    choice('menuWidth', 'Largura do menu', '160', [['160', '160'], ['220', '220'], ['280', '280']]),
    bool('isDisabled', 'Desativado', false, { hint: 'Volta o menu do navegador.' }),
  ],
  Preview: ({ values }) => (
    <div onContextMenu={own} className="ax-wide">
      <ContextMenu label="Ações do arquivo" items={items} size={values.size as Size} menuWidth={Number(values.menuWidth)} isDisabled={values.isDisabled as boolean}>
        <div className="ax-demo" style={{ minHeight: 140 }}>
          Clique com o botão direito aqui (ou toque e segure)
        </div>
      </ContextMenu>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>ContextMenu abre com o <b>botão direito</b> sobre uma área. É um atalho, nunca o único caminho.</>}
      sections={[
        {
          title: 'Caminho visível',
          good: { caption: 'As mesmas ações também têm um botão.', node: <div className="row">📄 ata.pdf <span style={{ opacity: 0.7 }}>⋯</span></div> },
          bad: { caption: 'Sem botão, quem usa teclado ou não sabe do atalho fica sem a ação.', node: <div className="row">📄 ata.pdf</div> },
        },
      ]}
      tips={['Junte com um MoreMenu para toque e teclado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ContextMenu'],
      body: jsx(
        'ContextMenu',
        [
          line('label="Ações do arquivo"'),
          str('size', v.size, 'md'),
          str('menuWidth', v.menuWidth, '160', 'menuWidth') && line(`menuWidth={${v.menuWidth}}`, 'menuWidth'),
          flag('isDisabled', v.isDisabled),
          line('items={['),
          line("  { label: 'Abrir', onClick: () => {} },"),
          line("  { label: 'Copiar caminho', onClick: () => {} },"),
          line("  { type: 'divider' },"),
          line("  { label: 'Mover para a lixeira', onClick: () => {} },"),
          line(']}'),
        ],
        [line('<div>Clique com o botão direito aqui</div>')],
      ),
    }),
  props: propTable<ContextMenuProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'A área que responde ao clique direito.' },
    { name: 'items', type: 'ContextMenuOption[]', default: '—', description: 'Ações, divisórias e seções. Ou menuContent.' },
    { name: 'label', type: 'string', default: "'Context menu'", description: 'Nome do menu.' },
    { name: 'menuWidth', type: 'number | string', default: "'160px'", description: 'Largura mínima.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Densidade dos itens.' },
    { name: 'presentation', type: "'popover' | 'bottom-sheet' | 'adaptive'", default: "'popover'", description: 'No cursor ou como folha.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Deixa o menu do navegador.' },
  ]),
}

export default doc
