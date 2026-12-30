import { Checkbox, Dropdown, DropdownItem, DropdownList, MenuToggle, MenuToggleCheckbox, Toolbar, ToolbarContent, ToolbarItem } from '@patternfly/react-core'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { useAppendTo } from '../context'

const items = ['api-pagamentos', 'catalogo', 'fila-emails', 'relatorios', 'busca', 'autenticacao']
const perPage = 4

function Page() {
  const [selected, setSelected] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const appendTo = useAppendTo()
  const all = selected.length === items.length
  const choose = (list: string[]) => (setSelected(list), setOpen(false))

  return (
    <>
      <p>
        A <b>seleção em massa</b> marca vários itens de uma lista, tabela ou visão em cartões, normalmente para agir sobre
        todos de uma vez.
      </p>

      <Section title="Experimentar">
        <Toolbar>
          <ToolbarContent>
            <ToolbarItem>
              <Dropdown
                isOpen={open}
                onOpenChange={setOpen}
                popperProps={{ appendTo }}
                toggle={(ref) => (
                  <MenuToggle
                    ref={ref}
                    isExpanded={open}
                    onClick={() => setOpen(!open)}
                    aria-label="Opções de seleção"
                    splitButtonItems={[
                      <MenuToggleCheckbox
                        key="c"
                        id="pf-massa-todos"
                        aria-label="Selecionar todos os itens"
                        isChecked={all ? true : selected.length ? null : false}
                        onChange={() => setSelected(selected.length ? [] : items)}
                      />,
                    ]}
                  >
                    {selected.length ? `${selected.length} ${selected.length > 1 ? 'selecionados' : 'selecionado'}` : ''}
                  </MenuToggle>
                )}
              >
                <DropdownList>
                  <DropdownItem isDisabled={!selected.length} onClick={() => choose([])}>Não selecionar nada</DropdownItem>
                  <DropdownItem onClick={() => choose([...new Set([...selected, ...items.slice(0, perPage)])])}>Selecionar a página ({perPage})</DropdownItem>
                  <DropdownItem onClick={() => choose(items)}>Selecionar todos ({items.length})</DropdownItem>
                </DropdownList>
              </Dropdown>
            </ToolbarItem>
          </ToolbarContent>
        </Toolbar>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.slice(0, perPage).map((name) => (
            <Checkbox
              key={name}
              id={`pf-massa-${name}`}
              label={name}
              isChecked={selected.includes(name)}
              onChange={(_, on) => setSelected(on ? [...selected, name] : selected.filter((n) => n !== name))}
            />
          ))}
        </div>
        <p>A lista mostra a página 1 de 2: a contagem vale para todas as páginas.</p>
      </Section>

      <Section title="A caixa do seletor">
        <Table
          head={['Situação', 'Como fica', 'Ao clicar']}
          rows={[
            ['Nada marcado', 'Vazia', 'Marca tudo.'],
            ['Parte marcada', 'Traço', 'Desmarca.'],
            ['Tudo marcado', 'Marcada', 'Desmarca.'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Na barra de ferramentas, o seletor vem primeiro.',
            'O menu oferece: nenhum (desativado se nada há), a página e todos; pode ter filtros prontos, como “com erro”.',
            'A seleção continua depois da ação, até a pessoa mudá-la.',
            'A caixa no cabeçalho da tabela serve quando não há barra de ferramentas.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/bulk-selection' }

export default page
