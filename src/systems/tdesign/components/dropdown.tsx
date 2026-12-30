import { Button, Dropdown, type DropdownProps } from 'tdesign-react'
import { ChevronDownIcon, DeleteIcon, DownloadIcon, Edit1Icon, FileCopyIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const options = (v: Values): DropdownProps['options'] => [
  { content: 'Editar', value: 'editar', prefixIcon: v.icons ? <Edit1Icon /> : undefined },
  { content: 'Duplicar', value: 'duplicar', prefixIcon: v.icons ? <FileCopyIcon /> : undefined, active: v.active as boolean },
  { content: 'Baixar', value: 'baixar', prefixIcon: v.icons ? <DownloadIcon /> : undefined, divider: v.divider as boolean, disabled: v.disabledItem as boolean },
  ...(v.submenu ? [{ content: 'Mover para', value: 'mover', children: [{ content: 'Arquivo', value: 'arquivo' }, { content: 'Lixeira', value: 'lixeira' }] }] : []),
  { content: 'Excluir', value: 'excluir', theme: v.danger ? ('error' as const) : ('default' as const), prefixIcon: v.icons ? <DeleteIcon /> : undefined },
]

function Demo({ values: v }: { values: Values }) {
  const [last, setLast] = useState('')
  return (
    <div className="stack" style={{ alignItems: 'center' }}>
      <Dropdown
        key={`${v.trigger}-${v.placement}-${v.direction}`}
        options={options(v)}
        trigger={v.trigger as DropdownProps['trigger']}
        placement={v.placement as DropdownProps['placement']}
        direction={v.direction as DropdownProps['direction']}
        disabled={v.disabled as boolean}
        hideAfterItemClick={v.hide as boolean}
        maxHeight={Number(v.maxHeight)}
        onClick={(item) => setLast(String(item.content))}
      >
        <Button variant="outline" suffix={<ChevronDownIcon />} disabled={v.disabled as boolean}>
          Ações do arquivo
        </Button>
      </Dropdown>
      <small aria-live="polite">{last ? `Escolhido: ${last}` : 'Nada escolhido'}</small>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('trigger', 'Abre com', 'click', [['click', 'Clique'], ['hover', 'Mouse em cima'], ['focus', 'Foco']]),
    select('placement', 'Posição', 'bottom-left', ['top', 'left', 'right', 'bottom', 'top-left', 'top-right', 'bottom-left', 'bottom-right']),
    choice('direction', 'Submenu abre para', 'right', [['right', 'Direita'], ['left', 'Esquerda']]),
    range('maxHeight', 'Altura máxima (px)', 300, [80, 300, 20], { prop: 'maxHeight' }),
    bool('icons', 'Ícones', true, { prop: 'options[].prefixIcon' }),
    bool('submenu', 'Submenu', false, { prop: 'options[].children' }),
    bool('divider', 'Divisor depois de "Baixar"', true, { prop: 'options[].divider' }),
    bool('danger', 'Excluir em vermelho', true, { prop: 'options[].theme' }),
    bool('active', 'Marcar "Duplicar"', false, { prop: 'options[].active' }),
    bool('disabledItem', 'Desativar "Baixar"', false, { prop: 'options[].disabled' }),
    bool('hide', 'Fechar ao escolher', true, { prop: 'hideAfterItemClick' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Dropdown guarda <b>um conjunto de ações</b> atrás de um gatilho, sem mexer no leiaute.</>}
      sections={[
        {
          title: 'O que vai no menu',
          good: { caption: 'Ações menos frequentes, com a perigosa separada no fim.', node: <p>Editar · Duplicar ┃ Excluir</p> },
          bad: { caption: 'Esconder a ação principal da tela dentro do menu.', node: <p>"Salvar" só dentro de "Mais"</p> },
        },
      ]}
      tips={['Para escolher um valor de formulário, use Select.', 'Menu comprido pede grupos ou níveis.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Dropdown'],
      extraImports: [icons(!!v.icons && 'Edit1Icon', !!v.icons && 'DeleteIcon')],
      setup: [
        line('const options = ['),
        line(`  { content: 'Editar', value: 'editar'${v.icons ? ', prefixIcon: <Edit1Icon />' : ''} },`, 'icons'),
        line(`  { content: 'Duplicar', value: 'duplicar'${v.active ? ', active: true' : ''} },`, 'active'),
        line(`  { content: 'Baixar', value: 'baixar'${v.divider ? ', divider: true' : ''}${v.disabledItem ? ', disabled: true' : ''} },`, 'divider'),
        ...(v.submenu ? [line("  { content: 'Mover para', value: 'mover', children: [{ content: 'Arquivo', value: 'arquivo' }] },", 'submenu')] : []),
        line(`  { content: 'Excluir', value: 'excluir'${v.danger ? ", theme: 'error' as const" : ''}${v.icons ? ', prefixIcon: <DeleteIcon />' : ''} },`, 'danger'),
        line(']'),
        line(''),
      ],
      body: jsx(
        'Dropdown',
        [
          line('options={options}'),
          str('trigger', v.trigger, 'hover'),
          str('placement', v.placement, 'bottom-left'),
          str('direction', v.direction, 'right'),
          num('maxHeight', v.maxHeight, 300),
          !v.hide && line('hideAfterItemClick={false}', 'hide'),
          flag('disabled', v.disabled),
        ],
        [line('<Button variant="outline">Ações do arquivo</Button>')],
      ),
    }),
  props: propTable<DropdownProps>()([
    { name: 'options', type: 'DropdownOption[]', default: '[]', description: 'Itens: content, value, prefixIcon, divider, disabled, active, theme, children.' },
    { name: 'trigger', type: "'hover' | 'click' | 'focus' | 'context-menu'", default: "'hover'", description: 'O que abre.' },
    { name: 'placement', type: "'bottom-left' | 'top' | …", default: "'bottom-left'", description: 'Onde o menu aparece.' },
    { name: 'direction', type: "'left' | 'right'", default: "'right'", description: 'Lado dos submenus.' },
    { name: 'maxHeight', type: 'number', default: '300', description: 'Altura antes de rolar.' },
    { name: 'hideAfterItemClick', type: 'boolean', default: 'true', description: 'Fecha depois da escolha.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Não abre.' },
    { name: 'onClick', type: '(item, context) => void', default: '—', description: 'Item escolhido.' },
    { name: 'popupProps', type: 'PopupProps', default: '—', description: 'Ajustes do popup.' },
  ]),
}

export default doc
