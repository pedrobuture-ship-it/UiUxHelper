import { CreditCardOutlined, FileTextOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Tabs, type TabsProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines, plainSizeControl, sizeDoc } from '../kit'

const base = [
  { key: 'dados', label: 'Dados', icon: <UserOutlined />, children: 'Nome, documento e contato.' },
  { key: 'cobranca', label: 'Cobrança', icon: <CreditCardOutlined />, children: 'Forma de pagamento e vencimento.' },
  { key: 'notas', label: 'Notas', icon: <FileTextOutlined />, children: 'Notas emitidas nos últimos meses.' },
]

function Demo({ values: v }: { values: Values }) {
  const [tabs, setTabs] = useState(base)
  const [next, setNext] = useState(1)
  const [active, setActive] = useState('dados')
  const editable = v.type === 'editable-card'
  const extra = v.many ? Array.from({ length: 9 }, (_, i) => ({ key: `ano-${i}`, label: `Ano ${2018 + i}`, icon: <FileTextOutlined />, children: `Resumo de ${2018 + i}.` })) : []
  const items = [...tabs, ...extra].map((t) => ({ ...t, icon: v.icon ? t.icon : undefined, disabled: !!v.disabled && t.key === 'notas' }))
  return (
    <div className="an-wide">
      <Tabs
        activeKey={active}
        onChange={setActive}
        type={v.type as TabsProps['type']}
        size={v.size as TabsProps['size']}
        tabPlacement={v.tabPlacement as TabsProps['tabPlacement']}
        centered={v.centered as boolean}
        tabBarExtraContent={v.extra ? <Button size="small">Exportar</Button> : undefined}
        style={{ height: 180 }}
        items={items}
        onEdit={
          editable
            ? (target, action) => {
                if (action === 'add') {
                  const key = `nova-${next}`
                  setNext(next + 1)
                  setTabs([...tabs, { key, label: `Aba ${next}`, icon: <FileTextOutlined />, children: 'Aba nova.' }])
                  setActive(key)
                } else {
                  const rest = tabs.filter((t) => t.key !== target)
                  setTabs(rest)
                  if (active === target) setActive(rest[0]?.key ?? '')
                }
              }
            : undefined
        }
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'line', [
      ['line', 'Linha', 'Alterna partes de um mesmo assunto.'],
      ['card', 'Cartão', 'Abas com cara de fichas.'],
      ['editable-card', 'Editável', 'Para abrir e fechar muitas visões.'],
    ]),
    choice('tabPlacement', 'Posição', 'top', [
      ['top', 'Cima'],
      ['end', 'Fim'],
      ['bottom', 'Baixo'],
      ['start', 'Início'],
    ]),
    plainSizeControl(),
    bool('centered', 'Centralizadas'),
    bool('icon', 'Ícones', false, { prop: 'items' }),
    bool('disabled', 'Desativar uma', false, { prop: 'items' }),
    bool('many', 'Muitas abas', false, { prop: 'items', hint: 'As que não cabem vão para um menu.' }),
    bool('extra', 'Ação ao lado', false, { prop: 'tabBarExtraContent' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.type}-${values.many}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Alterna conteúdos do mesmo contexto sem sair da página.</>}
      sections={[
        {
          title: 'Assunto',
          good: {
            caption: 'Partes de um mesmo cadastro.',
            node: <Tabs size="small" items={[{ key: '1', label: 'Dados' }, { key: '2', label: 'Cobrança' }]} />,
          },
          bad: {
            caption: 'Etapas em sequência são caso de Steps.',
            node: <Tabs size="small" items={[{ key: '1', label: 'Passo 1' }, { key: '2', label: 'Passo 2' }]} />,
          },
        },
      ]}
      tips={['Para um segundo nível de abas, o antd sugere Radio.Button.', 'Cartão editável serve quando a pessoa cria e fecha as próprias visões.']}
    />
  ),
  code: (v) => {
    const icon = !!v.icon
    return example({
      imports: ['Button', 'Tabs'].filter((n) => n === 'Tabs' || v.extra),
      extraImports: [icons(icon && 'CreditCardOutlined', icon && 'FileTextOutlined', icon && 'UserOutlined')],
      setup: [
        line('const items = [', 'many'),
        line(`  { key: 'dados', label: 'Dados'${icon ? ', icon: <UserOutlined />' : ''}, children: 'Nome e contato.' },`, 'icon'),
        line(`  { key: 'cobranca', label: 'Cobrança'${icon ? ', icon: <CreditCardOutlined />' : ''}, children: 'Pagamento.' },`, 'icon'),
        line(`  { key: 'notas', label: 'Notas'${icon ? ', icon: <FileTextOutlined />' : ''}${v.disabled ? ', disabled: true' : ''}, children: 'Notas emitidas.' },`, v.disabled ? 'disabled' : 'icon'),
        ...(v.many ? [line("  ...Array.from({ length: 9 }, (_, i) => ({ key: `ano-${i}`, label: `Ano ${2018 + i}`, children: null })),", 'many')] : []),
        ...lines(']', ''),
      ],
      body: jsx('Tabs', [
        str('type', v.type, 'line'),
        str('tabPlacement', v.tabPlacement, 'top'),
        str('size', v.size, 'medium'),
        flag('centered', v.centered),
        !!v.extra && { key: 'extra', text: 'tabBarExtraContent={<Button size="small">Exportar</Button>}' },
        v.type === 'editable-card' && { key: 'type', text: 'onEdit={(alvo, acao) => console.log(acao, alvo)}' },
        line('items={items}'),
      ]),
    })
  },
  props: propTable<TabsProps>()([
    { name: 'items', type: '{ key, label, children, icon, disabled, closable }[]', default: '[]', description: 'As abas e o conteúdo.' },
    { name: 'activeKey', type: 'string', default: '—', description: 'Aba atual, controlada.' },
    { name: 'type', type: "'line' | 'card' | 'editable-card'", default: "'line'", description: 'Desenho.' },
    { name: 'tabPlacement', type: "'top' | 'end' | 'bottom' | 'start'", default: "'top'", description: 'Lado das abas.' },
    sizeDoc,
    { name: 'centered', type: 'boolean', default: 'false', description: 'Centraliza as abas.' },
    { name: 'tabBarExtraContent', type: 'ReactNode | { left, right }', default: '—', description: 'Conteúdo ao lado das abas.' },
    { name: 'destroyOnHidden', type: 'boolean', default: 'false', description: 'Remove o conteúdo das abas escondidas.' },
    { name: 'onChange', type: '(key) => void', default: '—', description: 'Trocou de aba.' },
    { name: 'onEdit', type: '(alvo, ação) => void', default: '—', description: 'Abrir ou fechar (editable-card).' },
  ]),
}

export default doc
