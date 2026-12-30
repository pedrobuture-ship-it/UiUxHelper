import { Tab, TabList, TabPanel, Tabs, type TabsProps, Text } from '@react-spectrum/s2'
import Bell from '@react-spectrum/s2/icons/Bell'
import Settings from '@react-spectrum/s2/icons/Settings'
import User from '@react-spectrum/s2/icons/User'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const tabs = [
  ['perfil', 'Perfil', 'Nome, foto e contato.', 'User', User],
  ['avisos', 'Avisos', 'O que você quer receber.', 'Bell', Bell],
  ['conta', 'Conta', 'Senha e exclusão.', 'Settings', Settings],
] as const

const toProps = (v: Values): Omit<TabsProps, 'children'> => ({
  orientation: v.orientation as TabsProps['orientation'],
  density: v.density as TabsProps['density'],
  labelBehavior: (v.content === 'icon' ? 'hide' : 'show') as TabsProps['labelBehavior'],
  keyboardActivation: v.keyboardActivation as TabsProps['keyboardActivation'],
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal']]),
    choice('content', 'Conteúdo', 'text', [['text', 'Texto'], ['both', 'Ícone e texto'], ['icon', 'Só ícone', 'O texto vira dica e nome acessível.']], { prop: 'labelBehavior' }),
    choice('keyboardActivation', 'Setas do teclado', 'automatic', [['automatic', 'Trocam a aba'], ['manual', 'Só movem o foco', 'Para abas que demoram a carregar.']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-wide">
      <Tabs key={String(values.content)} aria-label="Configurações" {...toProps(values)} UNSAFE_style={{ width: '100%' }}>
        <TabList>
          {tabs.map(([id, label, , , Icon]) => (
            <Tab key={id} id={id}>
              {values.content !== 'text' ? <Icon /> : null}
              <Text>{label}</Text>
            </Tab>
          ))}
        </TabList>
        {tabs.map(([id, , body]) => (
          <TabPanel key={id} id={id}>
            <p>{body}</p>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Tabs divide um mesmo assunto em <b>partes de igual importância</b>, uma à vista por vez.
        </>
      }
      sections={[
        {
          title: 'Partes, não passos',
          good: {
            caption: 'Seções que se podem visitar em qualquer ordem.',
            node: (
              <Tabs aria-label="Produto">
                <TabList>
                  <Tab id="a">Descrição</Tab>
                  <Tab id="b">Medidas</Tab>
                </TabList>
                <TabPanel id="a">Algodão, lavável à máquina.</TabPanel>
                <TabPanel id="b">40 × 30 cm.</TabPanel>
              </Tabs>
            ),
          },
          bad: {
            caption: 'Etapas em sequência pedem outro padrão.',
            node: (
              <Tabs aria-label="Compra">
                <TabList>
                  <Tab id="a">1. Endereço</Tab>
                  <Tab id="b">2. Pagamento</Tab>
                </TabList>
                <TabPanel id="a">Informe o CEP.</TabPanel>
                <TabPanel id="b">Escolha o cartão.</TabPanel>
              </Tabs>
            ),
          },
        },
      ]}
      tips={[
        'Se uma aba tem ícone, todas têm.',
        'Não coloque abas dentro de abas.',
        'Sem largura para todas, o componente as troca por um seletor; não corte os nomes.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tab', 'TabList', 'TabPanel', 'Tabs', ...(v.content !== 'text' ? ['Text'] : [])],
      icons: v.content === 'text' ? [] : tabs.map((t) => t[3]),
      body: jsx(
        'Tabs',
        [
          line('aria-label="Configurações"'),
          str('orientation', v.orientation, 'horizontal'),
          str('density', v.density, 'regular'),
          str('content', v.content === 'icon' ? 'hide' : '', '', 'labelBehavior'),
          str('keyboardActivation', v.keyboardActivation, 'automatic'),
          flag('isDisabled', v.isDisabled),
        ],
        [
          ...jsx(
            'TabList',
            [],
            tabs.flatMap(([id, label, , icon]) =>
              v.content === 'text' ? [line(`<Tab id="${id}">${label}</Tab>`)] : jsx('Tab', [line(`id="${id}"`)], [line(`<${icon} />`, 'content'), line(`<Text>${label}</Text>`, 'content')]),
            ),
          ),
          ...tabs.map(([id, , body]) => line(`<TabPanel id="${id}">${body}</TabPanel>`)),
        ],
      ),
    }),
  props: propTable<TabsProps>()([
    { name: 'selectedKey', type: 'Key | null', default: '—', description: 'Aba aberta (controlado).' },
    { name: 'defaultSelectedKey', type: 'Key', default: 'a primeira', description: 'Aba aberta no começo.' },
    { name: 'onSelectionChange', type: '(key: Key) => void', default: '—', description: 'Chamado na troca.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'density', type: "'compact' | 'regular'", default: "'regular'", description: 'Altura das abas.' },
    { name: 'labelBehavior', type: "'show' | 'hide'", default: "'show'", description: 'Esconde o texto, deixando o ícone.' },
    { name: 'keyboardActivation', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Se as setas já trocam a aba.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Abas desativadas.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
  ]),
}

export default doc
