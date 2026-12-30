import {
  NavCategory,
  NavCategoryItem,
  NavDrawer,
  NavDrawerBody,
  NavItem,
  NavSectionHeader,
  NavSubItem,
  NavSubItemGroup,
  type NavDrawerProps,
} from '@fluentui/react-components'
import { BoardRegular, PeopleRegular, SettingsRegular, WrenchRegular } from '@fluentui/react-icons'
import { bool, choice } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

function Menu({ values }: { values: Values }) {
  const icons = values.icons as boolean
  return (
    <NavDrawer
      type="inline"
      open
      density={values.density as NavDrawerProps['density']}
      multiple={values.multiple as boolean}
      defaultSelectedValue="painel"
      defaultOpenCategories={['servicos']}
      style={{ height: 250, width: 240 }}
    >
      <NavDrawerBody>
        <NavSectionHeader>Oficina</NavSectionHeader>
        <NavItem value="painel" icon={icons ? <BoardRegular /> : undefined}>Painel</NavItem>
        <NavCategory value="servicos">
          <NavCategoryItem icon={icons ? <WrenchRegular /> : undefined}>Serviços</NavCategoryItem>
          <NavSubItemGroup>
            <NavSubItem value="abertos">Abertos</NavSubItem>
            <NavSubItem value="concluidos">Concluídos</NavSubItem>
          </NavSubItemGroup>
        </NavCategory>
        <NavItem value="clientes" icon={icons ? <PeopleRegular /> : undefined}>Clientes</NavItem>
        <NavItem value="ajustes" icon={icons ? <SettingsRegular /> : undefined}>Ajustes</NavItem>
      </NavDrawerBody>
    </NavDrawer>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('density', 'Densidade', 'medium', [['small', 'Compacta'], ['medium', 'Normal']]),
    bool('icons', 'Ícones', true, { prop: 'icon', hint: 'Use nas categorias quando der. Não faça menu só de ícones.' }),
    bool('multiple', 'Várias categorias abertas'),
  ],

  Preview: ({ values }) => <Menu key={String(values.multiple)} values={values} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Lista as <b>seções principais</b> do app, sempre à mão. São no máximo dois níveis; para hierarquias
          mais fundas, use <b>Tree</b>.
        </>
      }
      tips={[
        'Categorias abrem e fecham; elas não são links.',
        'Rótulos curtos, só com a primeira letra maiúscula.',
        'A largura padrão é 260px; até 640px de tela, o menu passa a sobrepor o conteúdo.',
        'Busca e favoritos não substituem uma navegação coerente.',
      ]}
    />
  ),

  code: (v) => {
    const icon = (name: string) => (v.icons ? ` icon={<${name} />}` : '')
    return example({
      imports: ['NavCategory', 'NavCategoryItem', 'NavDrawer', 'NavDrawerBody', 'NavItem', 'NavSubItem', 'NavSubItemGroup'],
      extraImports: [v.icons ? { key: 'icons', text: "import { BoardRegular, WrenchRegular } from '@fluentui/react-icons'" } : false],
      body: jsx(
        'NavDrawer',
        [{ text: 'type="inline"' }, { text: 'open' }, str('density', v.density, 'medium'), flag('multiple', v.multiple), { text: 'defaultSelectedValue="painel"' }],
        [
          line('<NavDrawerBody>'),
          line(`  <NavItem value="painel"${icon('BoardRegular')}>Painel</NavItem>`, v.icons ? 'icons' : undefined),
          line('  <NavCategory value="servicos">'),
          line(`    <NavCategoryItem${icon('WrenchRegular')}>Serviços</NavCategoryItem>`, v.icons ? 'icons' : undefined),
          line('    <NavSubItemGroup>'),
          line('      <NavSubItem value="abertos">Abertos</NavSubItem>'),
          line('    </NavSubItemGroup>'),
          line('  </NavCategory>'),
          line('</NavDrawerBody>'),
        ],
      ),
    })
  },

  props: propTable<NavDrawerProps>()([
    { name: 'density', type: "'small' | 'medium'", default: "'medium'", description: 'Altura dos itens.' },
    { name: 'multiple', type: 'boolean', default: 'true', description: 'Várias categorias abertas.' },
    { name: 'selectedValue', type: 'string', default: '—', description: 'Item atual.' },
    { name: 'defaultOpenCategories', type: 'string[]', default: '—', description: 'Categorias abertas no início.' },
    { name: 'onNavItemSelect', type: '(ev, data) => void', default: '—', description: 'Chamado ao escolher um item.' },
    { name: 'type', type: "'overlay' | 'inline'", default: "'overlay'", description: 'Sobrepõe ou fica ao lado.' },
    { name: 'open', type: 'boolean', default: 'false', description: 'Visível.' },
  ]),
}

export default doc
