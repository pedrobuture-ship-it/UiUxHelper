import { example as base, line } from '../code'
import { choice, select } from '../controls'
import type { CodeLine, Values } from '../types'

/** Nomes exportados por um subcaminho com outro nome. Os demais vêm do subcaminho de mesmo nome. */
const paths: Record<string, string> = {
  AvatarStatusDot: 'Avatar',
  AvatarGroupOverflow: 'AvatarGroup',
  BreadcrumbItem: 'Breadcrumbs',
  ChatComposer: 'Chat', ChatComposerDrawer: 'Chat', ChatComposerInput: 'Chat', ChatDictationButton: 'Chat', ChatLayout: 'Chat',
  ChatMessage: 'Chat', ChatMessageBubble: 'Chat', ChatMessageList: 'Chat', ChatMessageMetadata: 'Chat', ChatSendButton: 'Chat',
  ChatSystemMessage: 'Chat', ChatTokenizedText: 'Chat', ChatToolCalls: 'Chat',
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
