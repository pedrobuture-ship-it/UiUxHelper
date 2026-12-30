import { useState } from 'react'
import { Divider, Dropdown, DropdownGroup, DropdownItem, DropdownList, MenuToggle, type DropdownProps, type MenuToggleProps } from '@patternfly/react-core'
import { EllipsisVIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { example, icons, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const appendTo = useAppendTo()
  const plain = values.variant === 'plain'
  const item = (label: string, extra = {}) => (
    <DropdownItem key={label} description={values.description ? `Explica o que “${label}” faz.` : undefined} {...extra}>
      {label}
    </DropdownItem>
  )
  const list = <DropdownList>{['Editar', 'Duplicar', 'Arquivar'].map((l) => item(l))}</DropdownList>
  return (
    <Dropdown
      isOpen={open}
      onSelect={() => setOpen(false)}
      onOpenChange={setOpen}
      popperProps={{ appendTo }}
      toggle={(ref) => (
        <MenuToggle ref={ref} isExpanded={open} isDisabled={values.isDisabled as boolean} variant={values.variant as MenuToggleProps['variant']} icon={plain ? <EllipsisVIcon /> : undefined} aria-label={plain ? 'Mais ações' : undefined} onClick={() => setOpen(!open)}>
          {plain ? undefined : String(values.label)}
        </MenuToggle>
      )}
    >
      {values.grouped ? <DropdownGroup label="Projeto">{list}</DropdownGroup> : list}
      {!!values.danger && (
        <>
          <Divider component="li" />
          <DropdownList>{item('Excluir', { isDanger: true })}</DropdownList>
        </>
      )}
    </Dropdown>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Botão', 'default', [
      ['default', 'Padrão', 'Com borda, o mais comum.'],
      ['primary', 'Primário', 'Quando o menu é a ação principal da página.'],
      ['secondary', 'Secundário', 'Ações de apoio com alguma ênfase.'],
      ['plain', 'Só ícone', 'O "kebab" (três pontos), quando falta espaço.'],
    ], { prop: 'MenuToggle variant' }),
    txt('label', 'Texto', 'Ações', { prop: false, hint: 'Descreve o que há no menu. Na falta de nome melhor, “Ações”.' }),
    bool('grouped', 'Grupo com título', false, { prop: 'DropdownGroup' }),
    bool('description', 'Descrições', false, { prop: 'description' }),
    bool('danger', 'Item destrutivo', true, { prop: 'isDanger', hint: 'Separado por linha e com confirmação depois do clique.' }),
    bool('isDisabled', 'Desativado', false),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Dropdown guarda <b>ações ou links</b> atrás de um botão. Para escolher um valor que fica marcado, use Select.
        </>
      }
      sections={[
        {
          title: 'Tamanho do menu',
          good: { caption: 'Poucos itens, começando com verbo (até uns sete).', node: <div className="stack"><span>Editar</span><span>Duplicar</span><span>Arquivar</span></div> },
          bad: { caption: 'Lista longa e sem grupos é difícil de varrer.', node: <div className="stack"><span>Editar, Duplicar, Arquivar, Mover, Exportar, Importar, Compartilhar, Imprimir, Fixar, Renomear…</span></div> },
        },
        {
          title: 'Uma ação só',
          good: { caption: 'Um botão direto.', node: <Demo values={{ variant: 'primary', label: 'Ações', grouped: false, description: false, danger: false, isDisabled: false }} /> },
          bad: { caption: 'Menu com um único item só esconde a ação.', node: <span>Ações ▾ → Salvar</span> },
        },
      ]}
      tips={['Se uma das ações é bem mais usada, o botão dividido (splitButtonItems do MenuToggle) a deixa a um clique.', 'Item indisponível por uma condição: desative e explique com uma dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.danger ? ['Divider'] : []), 'Dropdown', ...(v.grouped ? ['DropdownGroup'] : []), 'DropdownItem', 'DropdownList', 'MenuToggle'],
      extraImports: [useStateImport, icons(v.variant === 'plain' && 'EllipsisVIcon')],
      setup: [state('open', 'false'), line('')],
      body: [
        ...lines(
          '<Dropdown',
          '  isOpen={open}',
          '  onSelect={() => setOpen(false)}',
          '  onOpenChange={setOpen}',
          '  toggle={(ref) => (',
          '    <MenuToggle',
          '      ref={ref}',
          '      isExpanded={open}',
          '      onClick={() => setOpen(!open)}',
          v.variant !== 'default' && [`      variant="${v.variant}"`, 'variant'],
          !!v.isDisabled && ['      isDisabled', 'isDisabled'],
          v.variant === 'plain' && ['      icon={<EllipsisVIcon />}', 'variant'],
          v.variant === 'plain' && ['      aria-label="Mais ações"', 'variant'],
          v.variant === 'plain' ? '    />' : '    >',
          v.variant !== 'plain' && [`      ${String(v.label).replace(/[<>{}]/g, '')}`, 'label'],
          v.variant !== 'plain' && '    </MenuToggle>',
          '  )}',
          '>',
          !!v.grouped && ['  <DropdownGroup label="Projeto">', 'grouped'],
          '  <DropdownList>',
          v.description ? ['    <DropdownItem description="Muda o nome e a descrição.">Editar</DropdownItem>', 'description'] : '    <DropdownItem>Editar</DropdownItem>',
          '    <DropdownItem>Duplicar</DropdownItem>',
          '  </DropdownList>',
          !!v.grouped && ['  </DropdownGroup>', 'grouped'],
          !!v.danger && ['  <Divider component="li" />', 'danger'],
          !!v.danger && ['  <DropdownList>', 'danger'],
          !!v.danger && ['    <DropdownItem isDanger>Excluir</DropdownItem>', 'danger'],
          !!v.danger && ['  </DropdownList>', 'danger'],
          '</Dropdown>',
        ),
      ],
    }),
  props: propTable<DropdownProps>()([
    { name: 'toggle', type: '(ref) => ReactNode', default: '—', description: 'O botão que abre, em geral um MenuToggle.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto ou fechado.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Chamado ao clicar fora ou apertar Esc.' },
    { name: 'onSelect', type: '(event, value) => void', default: '—', description: 'Item escolhido.' },
    { name: 'popperProps', type: 'PopperOptions', default: '—', description: 'Posição do menu (position, direction, appendTo).' },
    { name: 'shouldFocusToggleOnSelect', type: 'boolean', default: 'false', description: 'Devolve o foco ao botão após escolher.' },
    { name: 'isScrollable', type: 'boolean', default: '—', description: 'Menu com rolagem.' },
    { name: 'isPlain', type: 'boolean', default: '—', description: 'Menu sem sombra.' },
  ]),
}

export default doc
