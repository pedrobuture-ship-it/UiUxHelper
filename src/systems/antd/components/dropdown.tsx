import { CopyOutlined, DeleteOutlined, DownOutlined, EditOutlined } from '@ant-design/icons'
import { App, Button, Dropdown, type DropdownProps, type MenuProps } from 'antd'
import { bool, choice, select } from '../../controls'
import { flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const { message } = App.useApp()
  const items: MenuProps['items'] = [
    { key: 'editar', label: 'Editar', icon: v.icons ? <EditOutlined /> : undefined, extra: v.extra ? 'Ctrl+E' : undefined },
    { key: 'duplicar', label: 'Duplicar', icon: v.icons ? <CopyOutlined /> : undefined },
    { type: 'divider' },
    { key: 'excluir', label: 'Excluir', danger: true, icon: v.icons ? <DeleteOutlined /> : undefined },
  ]
  const trigger = v.trigger as 'click' | 'hover' | 'contextMenu'
  return (
    <Dropdown
      menu={{ items, onClick: ({ key }) => message.info(`Ação escolhida: ${key}`) }}
      trigger={[trigger]}
      placement={v.placement as DropdownProps['placement']}
      arrow={v.arrow as boolean}
      disabled={v.disabled as boolean}
    >
      {trigger === 'contextMenu' ? (
        <div className="an-block" style={{ width: 240, height: 90 }} tabIndex={0}>
          Clique com o botão direito aqui
        </div>
      ) : (
        <Button icon={<DownOutlined />} iconPlacement="end" disabled={v.disabled as boolean}>
          Ações
        </Button>
      )}
    </Dropdown>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('trigger', 'Abre com', 'click', [
      ['click', 'Clique', 'Funciona com mouse, toque e teclado.'],
      ['hover', 'Mouse', 'O padrão da biblioteca; não vale em telas de toque.'],
      ['contextMenu', 'Botão direito', 'Atalho sobre um item; ofereça também outro caminho.'],
    ]),
    select('placement', 'Posição', 'bottomLeft', [['bottomLeft'], ['bottom'], ['bottomRight'], ['topLeft'], ['top'], ['topRight']]),
    bool('arrow', 'Seta'),
    bool('icons', 'Ícones nos itens', true, { prop: 'menu.items' }),
    bool('extra', 'Atalho ao lado', false, { prop: 'menu.items' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.trigger)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Guarda várias ações num botão. Abre um menu, e a escolha executa algo.</>}
      sections={[
        {
          title: 'O que esconder',
          good: {
            caption: 'A ação mais usada fica à vista; o resto no menu.',
            node: (
              <div className="row">
                <Button type="primary" size="small">
                  Editar
                </Button>
                <Button size="small">Mais ▾</Button>
              </div>
            ),
          },
          bad: { caption: 'Menu com um item só custa um clique a mais.', node: <Button size="small">Opções (1) ▾</Button> },
        },
      ]}
      tips={[
        'Para escolher um valor de formulário use Select, não Dropdown.',
        'O filho precisa aceitar os eventos de mouse, foco e clique.',
        'Dropdown.Button está obsoleto: junte dois botões com Space.Compact.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Dropdown'],
      extraImports: [icons(!!v.icons && 'CopyOutlined', !!v.icons && 'DeleteOutlined', 'DownOutlined', !!v.icons && 'EditOutlined')],
      setup: [
        ...lines('const items = ['),
        line(`  { key: 'editar', label: 'Editar'${v.icons ? ', icon: <EditOutlined />' : ''}${v.extra ? ", extra: 'Ctrl+E'" : ''} },`, v.extra ? 'extra' : 'icons'),
        line(`  { key: 'duplicar', label: 'Duplicar'${v.icons ? ', icon: <CopyOutlined />' : ''} },`, 'icons'),
        line("  { type: 'divider' as const },"),
        line(`  { key: 'excluir', label: 'Excluir', danger: true${v.icons ? ', icon: <DeleteOutlined />' : ''} },`, 'icons'),
        ...lines(']', ''),
      ],
      body: jsx(
        'Dropdown',
        [
          line('menu={{ items }}'),
          { key: 'trigger', text: `trigger={['${v.trigger}']}` },
          str('placement', v.placement, 'bottomLeft'),
          flag('arrow', v.arrow),
          flag('disabled', v.disabled),
        ],
        v.trigger === 'contextMenu'
          ? lines('<div>Clique com o botão direito aqui</div>')
          : [line(`<Button icon={<DownOutlined />} iconPlacement="end"${v.disabled ? ' disabled' : ''}>Ações</Button>`)],
      ),
    }),
  props: propTable<DropdownProps>()([
    { name: 'menu', type: 'MenuProps', default: '—', description: 'Itens e eventos do menu.' },
    { name: 'trigger', type: "('click' | 'hover' | 'contextMenu')[]", default: "['hover']", description: 'O que abre.' },
    { name: 'placement', type: "'bottomLeft' | 'bottom' | 'topRight' …", default: "'bottomLeft'", description: 'Onde o menu aparece.' },
    { name: 'arrow', type: 'boolean | { pointAtCenter }', default: 'false', description: 'Seta apontando o gatilho.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Não abre.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Abertura controlada.' },
    { name: 'onOpenChange', type: '(open, info) => void', default: '—', description: 'Abriu ou fechou.' },
    { name: 'popupRender', type: '(menu) => ReactNode', default: '—', description: 'Acrescenta conteúdo ao redor do menu.' },
    { name: 'destroyOnHidden', type: 'boolean', default: 'false', description: 'Remove o menu ao fechar.' },
  ]),
}

export default doc
