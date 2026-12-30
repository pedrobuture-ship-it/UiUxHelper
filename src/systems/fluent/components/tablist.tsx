import { Tab, TabList, type TabListProps } from '@fluentui/react-components'
import { CalendarRegular, MailRegular, PeopleRegular } from '@fluentui/react-icons'
import { bool, choice, variant } from '../../controls'
import { example, flag, iconImport, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const tabs = [
  ['email', 'E-mails', MailRegular, 'MailRegular'],
  ['agenda', 'Agenda', CalendarRegular, 'CalendarRegular'],
  ['contatos', 'Contatos', PeopleRegular, 'PeopleRegular'],
] as const

const toProps = (v: Values): TabListProps => ({
  appearance: v.appearance as TabListProps['appearance'],
  size: v.size as TabListProps['size'],
  vertical: v.vertical as boolean,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'transparent', {
      transparent: 'O padrão, com a linha no item atual.',
      subtle: 'Com fundo ao passar o mouse.',
      'subtle-circular': 'Em pílulas discretas.',
      'filled-circular': 'Em pílulas preenchidas.',
    }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('icons', 'Ícones', false, { prop: 'icon', hint: 'Todas as abas no mesmo formato.' }),
    bool('vertical', 'Vertical'),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <TabList {...toProps(values)} defaultSelectedValue="email">
      {tabs.map(([value, label, Icon]) => (
        <Tab key={value} value={value} icon={values.icons ? <Icon /> : undefined}>
          {label}
        </Tab>
      ))}
    </TabList>
  ),
  Sample: ({ option }) => (
    <TabList appearance={option as TabListProps['appearance']} size="small" defaultSelectedValue="a">
      <Tab value="a">Aba</Tab>
    </TabList>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Alterna entre <b>categorias de um mesmo conteúdo</b> sem trocar de página. Para ir a outro lugar, use
          link; para iniciar uma ação, <b>Button</b>.
        </>
      }
      sections={[
        {
          title: 'Rótulos',
          good: { caption: 'Curtos e paralelos.', node: <TabList size="small" defaultSelectedValue="a"><Tab value="a">Arquivos</Tab><Tab value="b">Fotos</Tab></TabList> },
          bad: { caption: 'Verbos misturados com nomes.', node: <TabList size="small" defaultSelectedValue="a"><Tab value="a">Ver arquivos</Tab><Tab value="b">Fotos.</Tab></TabList> },
        },
      ]}
      tips={['Abas não quebram linha nem rolam: o que sobra vai para um menu.', 'Aba só com ícone precisa de aria-label e tooltip.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Tab', 'TabList'],
      extraImports: [iconImport('icons', v.icons, ...tabs.map((t) => t[3]))],
      body: jsx(
        'TabList',
        [
          str('appearance', v.appearance, 'transparent'),
          str('size', v.size, 'medium'),
          flag('vertical', v.vertical),
          flag('disabled', v.disabled),
          { text: 'defaultSelectedValue="email"' },
        ],
        tabs.map(([value, label, , name]) => line(`<Tab value="${value}"${v.icons ? ` icon={<${name} />}` : ''}>${label}</Tab>`, v.icons ? 'icons' : undefined)),
      ),
    }),

  props: propTable<TabListProps>()([
    { name: 'appearance', type: "'transparent' | 'subtle' | 'subtle-circular' | 'filled-circular'", default: "'transparent'", description: 'Estilo.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Empilha as abas.' },
    { name: 'selectedValue', type: 'string', default: '—', description: 'Aba atual, quando controlado.' },
    { name: 'onTabSelect', type: '(ev, data) => void', default: '—', description: 'Chamado ao trocar.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa todas.' },
  ]),
}

export default doc
