import { useRef, useState } from 'react'
import { Button, Dropdown, DropdownList, MenuToggle, OverflowMenu, OverflowMenuContent, OverflowMenuControl, OverflowMenuDropdownItem, OverflowMenuGroup, OverflowMenuItem, type OverflowMenuProps } from '@patternfly/react-core'
import { EllipsisVIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { example, icons, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const appendTo = useAppendTo()
  const persist = values.persist as boolean
  return (
    <div ref={box} className="bounds" style={{ width: `${values.width}%`, padding: 8, overflow: 'hidden' }}>
      <OverflowMenu key={`${values.breakpoint}-${values.width}-${persist}`} breakpoint={values.breakpoint as OverflowMenuProps['breakpoint']} breakpointReference={() => box.current!}>
        <OverflowMenuContent>
          <OverflowMenuGroup groupType="button">
            <OverflowMenuItem isPersistent={persist}>
              <Button>Criar</Button>
            </OverflowMenuItem>
            <OverflowMenuItem>
              <Button variant="secondary">Importar</Button>
            </OverflowMenuItem>
            <OverflowMenuItem>
              <Button variant="secondary">Exportar</Button>
            </OverflowMenuItem>
          </OverflowMenuGroup>
        </OverflowMenuContent>
        <OverflowMenuControl hasAdditionalOptions>
          <Dropdown
            isOpen={open}
            onOpenChange={setOpen}
            onSelect={() => setOpen(false)}
            popperProps={{ appendTo }}
            toggle={(ref) => <MenuToggle ref={ref} variant="plain" aria-label="Mais ações" isExpanded={open} icon={<EllipsisVIcon />} onClick={() => setOpen(!open)} />}
          >
            <DropdownList>
              {!persist && <OverflowMenuDropdownItem itemId={0} isShared>Criar</OverflowMenuDropdownItem>}
              <OverflowMenuDropdownItem itemId={1} isShared>Importar</OverflowMenuDropdownItem>
              <OverflowMenuDropdownItem itemId={2} isShared>Exportar</OverflowMenuDropdownItem>
              <OverflowMenuDropdownItem itemId={3}>Arquivar</OverflowMenuDropdownItem>
            </DropdownList>
          </Dropdown>
        </OverflowMenuControl>
      </OverflowMenu>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('width', 'Largura da caixa (%)', 100, [20, 100, 5], { prop: false, hint: 'Estreite para ver as ações irem para o menu.' }),
    choice('breakpoint', 'Ponto de corte', 'sm', [['sm', 'sm', '576px'], ['md', 'md', '768px'], ['lg', 'lg', '992px']]),
    bool('persist', 'Ação principal sempre visível', true, { prop: 'isPersistent' }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-full">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Overflow menu <b>recolhe ações num menu</b> quando não cabem lado a lado, como numa barra, num cartão ou na
          passagem do computador para o celular.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Três ou mais ações: a principal visível, o resto no menu.', node: <Demo values={{ width: 100, breakpoint: 'sm', persist: true }} /> },
          bad: { caption: 'Com uma ou duas ações, o menu só esconde.', node: <MenuToggle variant="plain" aria-label="Mais ações" icon={<EllipsisVIcon />} /> },
        },
      ]}
      tips={['Coloque o menu no lado direito do contêiner.', 'Para esconder conteúdo (e não ações), use Expandable section.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Dropdown', 'DropdownList', 'MenuToggle', 'OverflowMenu', 'OverflowMenuContent', 'OverflowMenuControl', 'OverflowMenuDropdownItem', 'OverflowMenuGroup', 'OverflowMenuItem'],
      extraImports: [useStateImport, icons('EllipsisVIcon')],
      setup: [state('open', 'false'), line('')],
      body: lines(
        [`<OverflowMenu breakpoint="${v.breakpoint}">`, 'breakpoint'],
        '  <OverflowMenuContent>',
        '    <OverflowMenuGroup groupType="button">',
        [`      <OverflowMenuItem${v.persist ? ' isPersistent' : ''}>`, 'persist'],
        '        <Button>Criar</Button>',
        '      </OverflowMenuItem>',
        '      <OverflowMenuItem>',
        '        <Button variant="secondary">Importar</Button>',
        '      </OverflowMenuItem>',
        '    </OverflowMenuGroup>',
        '  </OverflowMenuContent>',
        '  <OverflowMenuControl hasAdditionalOptions>',
        '    <Dropdown',
        '      isOpen={open}',
        '      onOpenChange={setOpen}',
        '      toggle={(ref) => (',
        '        <MenuToggle ref={ref} variant="plain" aria-label="Mais ações" icon={<EllipsisVIcon />}',
        '          onClick={() => setOpen(!open)} />',
        '      )}',
        '    >',
        '      <DropdownList>',
        '        <OverflowMenuDropdownItem itemId={1} isShared>Importar</OverflowMenuDropdownItem>',
        '        <OverflowMenuDropdownItem itemId={2}>Arquivar</OverflowMenuDropdownItem>',
        '      </DropdownList>',
        '    </Dropdown>',
        '  </OverflowMenuControl>',
        '</OverflowMenu>',
      ),
    }),
  props: propTable<OverflowMenuProps>()([
    { name: 'breakpoint', type: "'sm' | 'md' | 'lg' | 'xl' | '2xl'", default: '— (obrigatório)', description: 'Abaixo dele, as ações vão para o menu.' },
    { name: 'breakpointReference', type: 'HTMLElement | ref | () => HTMLElement', default: 'a janela do navegador', description: 'Mede a largura de um contêiner em vez da tela.' },
    { name: 'isVertical', type: 'boolean', default: 'false', description: 'Usa a altura como medida.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'OverflowMenuContent e OverflowMenuControl.' },
  ]),
}

export default doc
