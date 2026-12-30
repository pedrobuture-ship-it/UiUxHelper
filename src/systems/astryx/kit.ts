import { example as base, line } from '../code'
import { str } from '../code'
import { bool, choice, select, txt } from '../controls'
import type { CodeLine, Values } from '../types'

/** Nomes exportados por um subcaminho com outro nome. Os demais vêm do subcaminho de mesmo nome. */
const paths: Record<string, string> = {
  AvatarStatusDot: 'Avatar',
  AvatarGroupOverflow: 'AvatarGroup',
  BreadcrumbItem: 'Breadcrumbs',
  ChatComposer: 'Chat', ChatComposerDrawer: 'Chat', ChatComposerInput: 'Chat', ChatDictationButton: 'Chat', ChatLayout: 'Chat',
  ChatMessage: 'Chat', ChatMessageBubble: 'Chat', ChatMessageList: 'Chat', ChatMessageMetadata: 'Chat', ChatSendButton: 'Chat',
  ChatSystemMessage: 'Chat', ChatTokenizedText: 'Chat', ChatToolCalls: 'Chat', useChatDictation: 'Chat',
  CheckboxListItem: 'CheckboxList',
  CollapsibleGroup: 'Collapsible',
  DialogHeader: 'Dialog',
  DrawerHeader: 'Drawer',
  DropdownMenuItem: 'DropdownMenu',
  FieldLabel: 'Field',
  GridSpan: 'Grid',
  Heading: 'Heading',
  InputGroupText: 'InputGroup',
  InternationalizationProvider: 'i18n',
  LayerProvider: 'Layer',
  LayoutContent: 'Layout', LayoutFooter: 'Layout', LayoutHeader: 'Layout', LayoutPanel: 'Layout',
  LinkProvider: 'Link',
  ListItem: 'List',
  MediaTheme: 'theme',
  MetadataListItem: 'MetadataList',
  RadioListItem: 'RadioList',
  StackItem: 'Stack',
  NavHeadingMenu: 'NavMenu', NavHeadingMenuItem: 'NavMenu',
  TopNavMenu: 'TopNav', TopNavMegaMenu: 'TopNav', TopNavMegaMenuItem: 'TopNav', SideNavCollapseButton: 'SideNav',
  ResizeHandle: 'Resizable', useResizable: 'Resizable',
  SegmentedControlItem: 'SegmentedControl',
  SideNavHeading: 'SideNav', SideNavItem: 'SideNav', SideNavSection: 'SideNav',
  Step: 'Stepper',
  SyntaxTheme: 'theme',
  Tab: 'TabList', TabMenu: 'TabList',
  TableBody: 'Table', TableCell: 'Table', TableHeader: 'Table', TableHeaderCell: 'Table', TableRow: 'Table',
  useTableSelection: 'Table', useTableSelectionState: 'Table', useTableSortable: 'Table', useTableSortableState: 'Table', proportional: 'Table', pixel: 'Table',
  Theme: 'theme', defineTheme: 'theme',
  ToggleButtonGroup: 'ToggleButton',
  TopNavHeading: 'TopNav', TopNavItem: 'TopNav',
  TransferListSelector: 'TransferList',
  CheckboxIndicator: 'Indicator',
  CheckIndicator: 'Indicator',
  RadioIndicator: 'Indicator',
  usePowerSearchConfig: 'PowerSearch',
  createStaticSource: 'Typeahead',
  useImperativeAlertDialog: 'AlertDialog',
  useToast: 'Toast',
}

interface Options {
  /** Componentes e ajudantes do @astryxdesign/core; cada um vira um import do seu subcaminho. */
  imports: string[]
  extraImports?: (CodeLine | string | false)[]
  setup?: (CodeLine | string | false)[]
  body: (CodeLine | string | false)[]
}

const lines = (list: (CodeLine | string | false)[]) => list.filter((l) => l !== false).map((l) => (typeof l === 'string' ? line(l) : l))

export function example({ imports, extraImports = [], setup = [], body }: Options): CodeLine[] {
  const groups = new Map<string, string[]>()
  for (const name of imports) {
    const path = paths[name] ?? name
    groups.set(path, [...(groups.get(path) ?? []), name])
  }
  return base({
    imports: [],
    extraImports: [
      ...[...groups].map(([path, names]) => line(`import { ${names.join(', ')} } from '@astryxdesign/core/${path}'`)),
      ...lines(extraImports),
    ],
    setup: lines(setup),
    body: lines(body),
  })
}

/** Linha de import dos ícones usados nos exemplos (lucide-react, o conjunto do tema Neutral). */
export const lucide = (...names: string[]) => `import { ${names.join(', ')} } from 'lucide-react'`
export const useStateImport = "import { useState } from 'react'"

export type Status = 'error' | 'warning' | 'success'

/** Controles de validação comuns aos campos. */
export const statusControls = [
  select('status', 'Estado', '', [
    ['', 'Normal'],
    ['success', 'Sucesso'],
    ['warning', 'Alerta'],
    ['error', 'Erro'],
  ]),
]

const statusMessages: Record<Status, string> = {
  success: 'Tudo certo.',
  warning: 'Confira antes de continuar.',
  error: 'Corrija este campo.',
}

export const statusProp = (v: Values) => (v.status ? { type: v.status as Status, message: statusMessages[v.status as Status] } : undefined)
export const statusLine = (v: Values): CodeLine | false =>
  !!v.status && { key: 'status', text: `status={{ type: '${v.status}', message: '${statusMessages[v.status as Status]}' }}` }

export const sizes = () =>
  choice('size', 'Tamanho', 'md', [
    ['sm', 'P', 'Compacto, para barras e tabelas.'],
    ['md', 'M', 'O padrão.'],
    ['lg', 'G', 'Mais alto, para toque e chamadas principais.'],
  ])

export type Size = 'sm' | 'md' | 'lg'

export const statusDoc = {
  name: 'status' as const,
  type: "{ type: 'error' | 'warning' | 'success'; message?: string }",
  default: '—',
  description: 'Estado de validação, com a mensagem abaixo do campo.',
}

/** Controles comuns aos campos: rótulo, legenda, obrigatoriedade, desativado e validação. */
export const fieldControls = (label: string, description = '') => [
  txt('label', 'Rótulo', label),
  txt('description', 'Legenda', description),
  choice('requirement', 'Preenchimento', '', [['', 'Sem aviso'], ['required', 'Obrigatório'], ['optional', 'Opcional']], { prop: 'isRequired' }),
  bool('isDisabled', 'Desativado'),
  ...statusControls,
]

export const fieldProps = (v: Values) => ({
  label: String(v.label),
  description: String(v.description) || undefined,
  isRequired: v.requirement === 'required' || undefined,
  isOptional: v.requirement === 'optional' || undefined,
  isDisabled: v.isDisabled as boolean,
  status: statusProp(v),
})

export const fieldLines = (v: Values): (CodeLine | false)[] => [
  str('label', v.label),
  str('description', v.description, ''),
  v.requirement === 'required' && { key: 'requirement', text: 'isRequired' },
  v.requirement === 'optional' && { key: 'requirement', text: 'isOptional' },
  !!v.isDisabled && { key: 'isDisabled', text: 'isDisabled' },
  statusLine(v),
]

export const fieldDocs = [
  { name: 'label' as const, type: 'string', default: '—', description: 'Rótulo do campo, sempre lido pelo leitor de tela.' },
  { name: 'description' as const, type: 'string', default: '—', description: 'Explicação abaixo do rótulo.' },
  { name: 'isRequired' as const, type: 'boolean', default: 'false', description: 'Mostra o aviso de obrigatório.' },
  { name: 'isOptional' as const, type: 'boolean', default: 'false', description: 'Mostra o aviso de opcional.' },
  { name: 'isDisabled' as const, type: 'boolean', default: 'false', description: 'Desativa o campo.' },
  statusDoc,
]
