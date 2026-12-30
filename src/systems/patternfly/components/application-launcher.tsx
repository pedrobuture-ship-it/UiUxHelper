import { useState } from 'react'
import { Divider, Dropdown, DropdownGroup, DropdownItem, DropdownList, MenuToggle, type DropdownProps } from '@patternfly/react-core'
import { ThIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { example, icons, lines, state, useStateImport } from '../kit'

// Aplicativos inventados.
const apps = ['Painel de projetos', 'Registro de imagens', 'Central de logs']

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const appendTo = useAppendTo()
  const list = (
    <DropdownList>
      {apps.map((name) => (
        <DropdownItem key={name} isExternalLink={values.external as boolean} description={values.description ? 'Abre em outra janela.' : undefined}>
          {name}
        </DropdownItem>
      ))}
    </DropdownList>
  )
  return (
    <Dropdown
      isOpen={open}
      onOpenChange={setOpen}
      onSelect={() => setOpen(false)}
      popperProps={{ appendTo }}
      toggle={(ref) => <MenuToggle ref={ref} variant="plain" aria-label="Aplicativos" isExpanded={open} icon={<ThIcon />} onClick={() => setOpen(!open)} />}
    >
      {values.grouped ? <DropdownGroup label="Da plataforma">{list}</DropdownGroup> : list}
      {!!values.grouped && (
        <>
          <Divider component="li" />
          <DropdownGroup label="De apoio">
            <DropdownList>
              <DropdownItem>Documentação</DropdownItem>
            </DropdownList>
          </DropdownGroup>
        </>
      )}
    </Dropdown>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('external', 'Links externos', true, { prop: 'isExternalLink', hint: 'O ícone avisa que abre fora deste aplicativo.' }),
    bool('grouped', 'Grupos', false, { prop: 'DropdownGroup' }),
    bool('description', 'Descrições', false),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O lançador de aplicativos é um menu, em geral no topo, que abre <b>outros aplicativos web</b> numa nova janela.
          Não é um componente à parte: monta-se com Dropdown (ou Menu) e um botão de grade.
        </>
      }
      sections={[
        {
          title: 'O que entra',
          good: { caption: 'Outros aplicativos relacionados.', node: <div className="stack">{apps.map((a) => <span key={a}>{a} ↗</span>)}</div> },
          bad: { caption: 'Páginas do próprio aplicativo vão na navegação.', node: <div className="stack"><span>Início</span><span>Configurações</span><span>Sair</span></div> },
        },
      ]}
      tips={['Um lançador por tela, no Masthead.', 'Dê aria-label ao botão de grade.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Dropdown', ...(v.grouped ? ['DropdownGroup'] : []), 'DropdownItem', 'DropdownList', 'MenuToggle'],
      extraImports: [useStateImport, icons('ThIcon')],
      setup: [state('open', 'false'), line('')],
      body: lines(
        '<Dropdown',
        '  isOpen={open}',
        '  onOpenChange={setOpen}',
        '  toggle={(ref) => (',
        '    <MenuToggle ref={ref} variant="plain" aria-label="Aplicativos" icon={<ThIcon />}',
        '      isExpanded={open} onClick={() => setOpen(!open)} />',
        '  )}',
        '>',
        !!v.grouped && ['  <DropdownGroup label="Da plataforma">', 'grouped'],
        '  <DropdownList>',
        [`    <DropdownItem${v.external ? ' isExternalLink' : ''}${v.description ? ' description="Abre em outra janela."' : ''}>Painel de projetos</DropdownItem>`, v.description ? 'description' : 'external'],
        '  </DropdownList>',
        !!v.grouped && ['  </DropdownGroup>', 'grouped'],
        '</Dropdown>',
      ),
    }),
  props: propTable<DropdownProps>()([
    { name: 'toggle', type: '(ref) => ReactNode', default: '—', description: 'O botão de grade (MenuToggle plain).' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto ou fechado.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Fecha ao clicar fora.' },
    { name: 'onSelect', type: '(event, value) => void', default: '—', description: 'Item escolhido.' },
    { name: 'popperProps', type: 'PopperOptions', default: '—', description: 'Posição do menu.' },
  ]),
}

export default doc
