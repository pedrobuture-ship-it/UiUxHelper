import { ActionButton, Header, Heading, Keyboard, Menu, MenuItem, MenuSection, type MenuProps, MenuTrigger, type MenuTriggerProps, SubmenuTrigger, Text } from '@react-spectrum/s2'
import Copy from '@react-spectrum/s2/icons/Copy'
import Delete from '@react-spectrum/s2/icons/Delete'
import Share from '@react-spectrum/s2/icons/Share'
import { line, propTable, indent, jsx } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const content = (v: Values) => {
  const icons = v.icons as boolean
  const main = (
    <>
      <MenuItem id="copiar" textValue="Copiar">
        {icons && <Copy />}
        <Text slot="label">Copiar</Text>
        {!!v.descriptions && <Text slot="description">Para a área de transferência</Text>}
        {!!v.shortcuts && <Keyboard>Ctrl+C</Keyboard>}
      </MenuItem>
      <MenuItem id="excluir" textValue="Excluir">
        {icons && <Delete />}
        <Text slot="label">Excluir</Text>
        {!!v.descriptions && <Text slot="description">Vai para a lixeira</Text>}
        {!!v.shortcuts && <Keyboard>Del</Keyboard>}
      </MenuItem>
      {!!v.submenu && (
        <SubmenuTrigger>
          <MenuItem id="compartilhar" textValue="Compartilhar">
            {icons && <Share />}
            <Text slot="label">Compartilhar</Text>
          </MenuItem>
          <Menu>
            <MenuItem id="email">E-mail</MenuItem>
            <MenuItem id="link">Copiar link</MenuItem>
          </Menu>
        </SubmenuTrigger>
      )}
    </>
  )
  return v.sections ? (
    <>
      <MenuSection>
        <Header>
          <Heading>Arquivo</Heading>
        </Header>
        {main}
      </MenuSection>
      <MenuSection>
        <Header>
          <Heading>Exibição</Heading>
        </Header>
        <MenuItem id="detalhes">Mostrar detalhes</MenuItem>
      </MenuSection>
    </>
  ) : (
    main
  )
}

const code = (v: Values) => {
  const item = (id: string, label: string, icon: string, description: string, key: string) =>
    jsx('MenuItem', [line(`id="${id}"`), line(`textValue="${label}"`)], [
      ...(v.icons ? [line(`<${icon} />`, 'icons')] : []),
      line(`<Text slot="label">${label}</Text>`),
      ...(v.descriptions ? [line(`<Text slot="description">${description}</Text>`, 'descriptions')] : []),
      ...(v.shortcuts ? [line(`<Keyboard>${key}</Keyboard>`, 'shortcuts')] : []),
    ])
  const main = [
    ...item('copiar', 'Copiar', 'Copy', 'Para a área de transferência', 'Ctrl+C'),
    ...item('excluir', 'Excluir', 'Delete', 'Vai para a lixeira', 'Del'),
    ...(v.submenu
      ? jsx('SubmenuTrigger', [], [
          ...jsx('MenuItem', [line('id="compartilhar"'), line('textValue="Compartilhar"')], [...(v.icons ? [line('<Share />', 'icons')] : []), line('<Text slot="label">Compartilhar</Text>')]),
          ...jsx('Menu', [], [line('<MenuItem id="email">E-mail</MenuItem>'), line('<MenuItem id="link">Copiar link</MenuItem>')]),
        ]).map((l) => ({ ...l, key: l.key ?? 'submenu' }))
      : []),
  ]
  const section = (title: string, inside: typeof main) => jsx('MenuSection', [], [line('<Header>'), ...indent([line(`<Heading>${title}</Heading>`)]), line('</Header>'), ...inside])
  return v.sections ? [...section('Arquivo', main), ...section('Exibição', [line('<MenuItem id="detalhes">Mostrar detalhes</MenuItem>')])] : main
}

const doc: ComponentDoc = {
  controls: [
    sizes('Combine com o tamanho do botão que abre o menu.'),
    choice('selectionMode', 'Seleção', 'none', [['none', 'Nenhuma', 'Os itens são ações.'], ['single', 'Uma'], ['multiple', 'Várias']]),
    choice('trigger', 'Abre com', 'press', [['press', 'Clique'], ['longPress', 'Clique longo'], ['contextMenu', 'Botão direito']]),
    select('direction', 'Direção', 'bottom', [['bottom', 'Abaixo'], ['top', 'Acima'], ['start', 'No início'], ['end', 'No fim']]),
    bool('icons', 'Ícones', true, { prop: false }),
    bool('descriptions', 'Descrições', false, { prop: false, hint: 'Só quando ajudam a escolher.' }),
    bool('shortcuts', 'Atalhos', false, { prop: false }),
    bool('sections', 'Seções', false, { prop: false }),
    bool('submenu', 'Submenu', true, { prop: false }),
  ],
  Preview: ({ values }) => (
    <MenuTrigger direction={values.direction as MenuTriggerProps['direction']} trigger={values.trigger as MenuTriggerProps['trigger']}>
      <ActionButton>{values.trigger === 'contextMenu' ? 'Clique com o botão direito' : values.trigger === 'longPress' ? 'Segure para abrir' : 'Ações'}</ActionButton>
      <Menu
        key={String(values.selectionMode)}
        size={values.size as Size}
        selectionMode={values.selectionMode === 'none' ? undefined : (values.selectionMode as MenuProps<object>['selectionMode'])}
      >
        {content(values)}
      </Menu>
    </MenuTrigger>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Menu lista <b>ações ou opções</b> que aparecem a partir de um botão. Para escolher um valor num formulário, use <b>Picker</b>.
        </>
      }
      sections={[
        {
          title: 'Texto dos itens',
          good: {
            caption: 'Frases curtas, só a primeira maiúscula.',
            node: (
              <Menu aria-label="Exemplo certo">
                <MenuItem>Renomear</MenuItem>
                <MenuItem>Mover para pasta…</MenuItem>
              </Menu>
            ),
          },
          bad: {
            caption: 'Maiúsculas em tudo e reticências onde nada mais é pedido.',
            node: (
              <Menu aria-label="Exemplo errado">
                <MenuItem>RENOMEAR…</MenuItem>
                <MenuItem>Excluir Este Arquivo…</MenuItem>
              </Menu>
            ),
          },
        },
      ]}
      tips={[
        'Reticências só quando a ação ainda pede mais informação, em geral num diálogo.',
        'Descrição só quando ajuda a escolher; não repita a mesma coisa em todos.',
        'Item indisponível pode explicar o motivo com UnavailableMenuItemTrigger.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionButton', ...(v.sections ? ['Header', 'Heading'] : []), ...(v.shortcuts ? ['Keyboard'] : []), 'Menu', 'MenuItem', ...(v.sections ? ['MenuSection'] : []), 'MenuTrigger', ...(v.submenu ? ['SubmenuTrigger'] : []), 'Text'],
      icons: v.icons ? ['Copy', 'Delete', !!v.submenu && 'Share'] : [],
      body: jsx(
        'MenuTrigger',
        [v.direction !== 'bottom' && { key: 'direction', text: `direction="${v.direction}"` }, v.trigger !== 'press' && { key: 'trigger', text: `trigger="${v.trigger}"` }],
        [
          line('<ActionButton>Ações</ActionButton>'),
          ...jsx('Menu', [v.size !== 'M' && { key: 'size', text: `size="${v.size}"` }, v.selectionMode !== 'none' && { key: 'selectionMode', text: `selectionMode="${v.selectionMode}"` }], code(v)),
        ],
      ),
    }),
  props: propTable<MenuProps<object> & MenuTriggerProps>()([
    { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Se os itens ficam marcados.' },
    { name: 'selectedKeys', type: 'Iterable<Key>', default: '—', description: 'Itens marcados (controlado).' },
    { name: 'onAction', type: '(key: Key) => void', default: '—', description: 'Chamado quando um item é acionado.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Itens desativados.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho dos itens.' },
    { name: 'trigger', type: "'press' | 'longPress' | 'contextMenu'", default: "'press'", description: 'Gesto que abre (no MenuTrigger).' },
    { name: 'direction', type: "'bottom' | 'top' | 'left' | 'right' | 'start' | 'end'", default: "'bottom'", description: 'Lado em que abre (no MenuTrigger).' },
    { name: 'align', type: "'start' | 'end'", default: "'start'", description: 'Alinhamento com o botão (no MenuTrigger).' },
    { name: 'loadingState', type: 'LoadingState', default: '—', description: 'Mostra o carregamento de itens assíncronos.' },
    { name: 'isVirtualized', type: 'boolean', default: 'false', description: 'Só desenha os itens visíveis, em listas longas.' },
  ]),
}

export default doc
