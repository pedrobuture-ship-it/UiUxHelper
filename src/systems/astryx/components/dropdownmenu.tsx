import { DropdownMenu, type DropdownMenuOption, type DropdownMenuProps } from '@astryxdesign/core/DropdownMenu'
import { Icon } from '@astryxdesign/core/Icon'
import { Copy, Pencil, Trash2 } from 'lucide-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, type Size } from '../kit'

const options = (v: Values): DropdownMenuOption[] => {
  const icon = (glyph: typeof Copy) => (v.icons ? <Icon icon={glyph} /> : undefined)
  const actions = [
    { label: 'Renomear', icon: icon(Pencil), onClick: () => {} },
    { label: 'Duplicar', icon: icon(Copy), onClick: () => {} },
  ]
  const remove = { label: 'Excluir', icon: icon(Trash2), variant: 'destructive' as const, onClick: () => {} }
  return v.sections
    ? [{ type: 'section', title: 'Arquivo', items: actions }, { type: 'divider' }, remove]
    : [...actions, { type: 'divider' }, remove]
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto do botão', 'Ações', { prop: 'button.label' }),
    sizes(),
    choice('placement', 'Lado', 'below', [['below', 'Abaixo'], ['above', 'Acima'], ['start', 'Antes'], ['end', 'Depois']]),
    choice('alignment', 'Alinhamento', 'start', [['start', 'Início'], ['center', 'Centro'], ['end', 'Fim']]),
    choice('presentation', 'Apresentação', 'popover', [['popover', 'Flutuante', 'Preso ao botão.'], ['bottom-sheet', 'Folha', 'Sobe da base, para toque.'], ['adaptive', 'Adaptável', 'Folha só em telas de toque estreitas.']]),
    bool('icons', 'Ícones', true, { prop: 'items[].icon' }),
    bool('sections', 'Com seção', false, { prop: 'items' }),
    bool('hasChevron', 'Seta no botão', true),
  ],
  Preview: ({ values }) => (
    <DropdownMenu
      button={{ label: String(values.label), size: values.size as Size }}
      items={options(values)}
      placement={values.placement as DropdownMenuProps['placement']}
      alignment={values.alignment as DropdownMenuProps['alignment']}
      presentation={values.presentation as 'popover'}
      hasChevron={values.hasChevron as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>DropdownMenu guarda uma <b>lista de ações</b> atrás de um botão.</>}
      sections={[
        {
          title: 'Ações, não destinos',
          good: { caption: 'O botão diz o que há dentro.', node: <DropdownMenu button={{ label: 'Ações do arquivo', size: 'sm' }} items={[{ label: 'Renomear' }, { label: 'Duplicar' }]} /> },
          bad: { caption: 'Menu para navegar esconde os destinos; use uma navegação.', node: <DropdownMenu button={{ label: 'Ir para…', size: 'sm' }} items={[{ label: 'Início' }, { label: 'Relatórios' }]} /> },
        },
      ]}
      tips={['Acima de 10 ou 12 itens, agrupe em seções.', 'Ação que apaga fica separada e marcada como destructive.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DropdownMenu', ...(v.icons ? ['Icon'] : [])],
      extraImports: [!!v.icons && lucide('Copy', 'Pencil', 'Trash2')],
      body: jsx('DropdownMenu', [
        line(`button={{ label: ${JSON.stringify(v.label)}${v.size === 'md' ? '' : `, size: '${v.size}'`} }}`, 'label'),
        str('placement', v.placement, 'below'),
        str('alignment', v.alignment, 'start'),
        str('presentation', v.presentation, 'popover'),
        !v.hasChevron && line('hasChevron={false}', 'hasChevron'),
        line('items={[', 'sections'),
        !!v.sections && line("  { type: 'section', title: 'Arquivo', items: [", 'sections'),
        line(`  { label: 'Renomear'${v.icons ? ', icon: <Icon icon={Pencil} />' : ''}, onClick: () => {} },`, 'icons'),
        line(`  { label: 'Duplicar'${v.icons ? ', icon: <Icon icon={Copy} />' : ''}, onClick: () => {} },`, 'icons'),
        !!v.sections && line('  ] },', 'sections'),
        line("  { type: 'divider' },"),
        line(`  { label: 'Excluir'${v.icons ? ', icon: <Icon icon={Trash2} />' : ''}, variant: 'destructive', onClick: () => {} },`, 'icons'),
        line(']}'),
      ]),
    }),
  props: propTable<DropdownMenuProps>()([
    { name: 'button', type: 'ButtonProps sem onClick', default: "{ label: 'Menu' }", description: 'O botão que abre o menu.' },
    { name: 'items', type: 'DropdownMenuOption[]', default: '—', description: 'Ações, divisórias e seções. Ou use children com DropdownMenuItem.' },
    { name: 'placement', type: "'above' | 'below' | 'start' | 'end'", default: "'below'", description: 'Lado em que abre.' },
    { name: 'alignment', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Alinhamento nesse lado.' },
    { name: 'presentation', type: "'popover' | 'bottom-sheet' | 'adaptive'", default: "'popover'", description: 'Flutuante ou folha na base.' },
    { name: 'hasChevron', type: 'boolean', default: 'true', description: 'Seta no botão.' },
    { name: 'renderTrigger', type: '(props) => ReactNode', default: '—', description: 'Outro controle no lugar do botão.' },
    { name: 'isMenuOpen', type: 'boolean', default: '—', description: 'Abertura controlada.' },
    { name: 'onOpenChange', type: '(isOpen: boolean) => void', default: '—', description: 'Chamado ao abrir e fechar.' },
    { name: 'menuWidth', type: 'number | string', default: '—', description: 'Largura mínima.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Conteúdo acima das linhas.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Conteúdo abaixo das linhas.' },
  ]),
}

export default doc
