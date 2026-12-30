import { useState } from 'react'
import { Avatar, Badge, MenuToggle, MenuToggleAction, MenuToggleCheckbox, type MenuToggleProps } from '@patternfly/react-core'
import { CogIcon, EllipsisVIcon } from '@patternfly/react-icons'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import { face } from '../../media'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const plain = values.variant === 'plain'
  const split =
    values.split === 'checkbox'
      ? [<MenuToggleCheckbox key="c" id="pf-mt-all" aria-label="Selecionar tudo" />]
      : values.split === 'action'
        ? [<MenuToggleAction key="a">Salvar</MenuToggleAction>]
        : undefined
  return (
    <MenuToggle
      variant={values.variant as MenuToggleProps['variant']}
      status={(values.status || undefined) as MenuToggleProps['status']}
      size={values.size === 'sm' ? 'sm' : undefined}
      isExpanded={open}
      isDisabled={values.isDisabled as boolean}
      isFullWidth={values.isFullWidth as boolean}
      badge={values.badge ? <Badge>3</Badge> : undefined}
      icon={plain ? <EllipsisVIcon /> : values.avatar ? <Avatar src={face('#0066cc', 'AL')} alt="" size="sm" /> : undefined}
      splitButtonItems={split}
      aria-label={plain || split ? 'Mais opções' : undefined}
      onClick={() => setOpen(!open)}
    >
      {plain || split ? undefined : String(values.label)}
    </MenuToggle>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'default', [
      ['default', 'Padrão'],
      ['primary', 'Primária', 'Ação principal da página.'],
      ['secondary', 'Secundária'],
      ['plain', 'Só ícone', 'Três pontos.'],
      ['plainText', 'Texto', 'Sem borda, com texto.'],
    ]),
    txt('label', 'Texto', 'Projeto alfa', { prop: 'children' }),
    select('split', 'Botão dividido', '', [
      ['', 'Não'],
      ['action', 'Com ação', 'Um clique faz a ação mais comum; a seta abre o resto.'],
      ['checkbox', 'Com caixa de seleção', 'Para seleção em massa.'],
    ], { prop: 'splitButtonItems' }),
    select('status', 'Validação', '', [['', 'Nenhuma'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['danger', 'Erro']]),
    choice('size', 'Tamanho', 'default', [['sm', 'P'], ['default', 'M']]),
    bool('badge', 'Contador', false),
    bool('avatar', 'Avatar', false, { prop: 'icon' }),
    bool('isFullWidth', 'Largura total'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.isFullWidth ? 'min(360px, 100%)' : 'auto' }}>
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Menu toggle é o <b>botão que abre</b> um Dropdown, um Select ou um Menu. A seta mostra que há algo escondido.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'O rótulo diz o que há no menu ou o que está escolhido.', node: <div className="row"><MenuToggle>Projeto alfa</MenuToggle><MenuToggle>Ações</MenuToggle></div> },
          bad: { caption: '"Clique" não antecipa nada.', node: <div className="row"><MenuToggle>Clique aqui</MenuToggle></div> },
        },
        {
          title: 'Ícone',
          good: { caption: 'Só o kebab, um ícone que todos reconhecem.', node: <MenuToggle variant="plain" icon={<EllipsisVIcon />} aria-label="Mais ações" /> },
          bad: { caption: 'Ícone pouco óbvio sem texto deixa a pessoa adivinhando.', node: <MenuToggle variant="plain" icon={<CogIcon />} aria-label="Outras" /> },
        },
      ]}
      tips={['Botão só com ícone precisa de aria-label.', 'Para abrir o menu use o Dropdown ou o Select, que cuidam de foco e teclado.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.avatar ? ['Avatar'] : []), ...(v.badge ? ['Badge'] : []), 'MenuToggle', ...(v.split === 'action' ? ['MenuToggleAction'] : v.split === 'checkbox' ? ['MenuToggleCheckbox'] : [])],
      extraImports: [icons(v.variant === 'plain' && 'EllipsisVIcon')],
      body: jsx(
        'MenuToggle',
        [
          str('variant', v.variant, 'default'),
          str('status', v.status, ''),
          str('size', v.size, 'default'),
          raw('badge', v.badge, 'badge={<Badge>3</Badge>}'),
          raw('variant', v.variant === 'plain', 'icon={<EllipsisVIcon />}'),
          raw('avatar', v.avatar && v.variant !== 'plain', 'icon={<Avatar src="/foto.png" alt="" size="sm" />}'),
          raw('split', v.split === 'action', 'splitButtonItems={[<MenuToggleAction key="a">Salvar</MenuToggleAction>]}'),
          raw('split', v.split === 'checkbox', 'splitButtonItems={[<MenuToggleCheckbox key="c" id="todos" aria-label="Selecionar tudo" />]}'),
          raw('split', v.variant === 'plain' || v.split, 'aria-label="Mais opções"'),
          flag('isFullWidth', v.isFullWidth),
          flag('isDisabled', v.isDisabled),
        ],
        v.variant === 'plain' || v.split ? undefined : [text('label', v.label)],
      ),
    }),
  props: propTable<MenuToggleProps>()([
    { name: 'variant', type: "'default' | 'primary' | 'secondary' | 'plain' | 'plainText' | 'typeahead'", default: "'default'", description: 'Aparência.' },
    { name: 'isExpanded', type: 'boolean', default: 'false', description: 'Indica que o menu está aberto.' },
    { name: 'splitButtonItems', type: 'ReactNode[]', default: '—', description: 'Ação ou caixa antes da seta.' },
    { name: 'status', type: "'success' | 'warning' | 'danger'", default: '—', description: 'Validação.' },
    { name: 'size', type: "'default' | 'sm'", default: "'default'", description: 'Tamanho.' },
    { name: 'badge', type: 'ReactNode', default: '—', description: 'Contador ao lado do texto.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone ou avatar antes do texto.' },
    { name: 'isFullWidth', type: 'boolean', default: 'false', description: 'Ocupa toda a largura.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
