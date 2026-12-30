import { Collapse, Tag, type CollapseProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const { Panel } = Collapse

const ITEMS = [
  ['prazo', 'Qual é o prazo de entrega?', 'Até 5 dias úteis nas capitais.'],
  ['troca', 'Como faço uma troca?', 'Abra um pedido em até 30 dias.'],
  ['nota', 'Onde fica a nota fiscal?', 'Ela segue por e-mail junto do pedido.'],
]

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-full" style={{ maxWidth: 420, margin: '0 auto' }}>
    <Collapse
      defaultValue={v.all ? undefined : ['prazo']}
      defaultExpandAll={v.all as boolean}
      expandMutex={v.mutex as boolean}
      borderless={v.borderless as boolean}
      expandIconPlacement={v.side as CollapseProps['expandIconPlacement']}
      expandOnRowClick={v.row as boolean}
      expandIcon={v.icon as boolean}
      disabled={v.disabled as boolean}
    >
      {ITEMS.map(([value, header, content]) => (
        <Panel key={value} value={value} header={header} headerRightContent={v.extra && value === 'troca' ? <Tag size="small">Novo</Tag> : undefined}>
          {content}
        </Panel>
      ))}
    </Collapse>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    bool('mutex', 'Um por vez', false, { prop: 'expandMutex' }),
    bool('all', 'Começa tudo aberto', false, { prop: 'defaultExpandAll' }),
    choice('side', 'Lado da seta', 'left', [['left', 'Esquerda'], ['right', 'Direita']], { prop: 'expandIconPlacement' }),
    bool('icon', 'Seta', true, { prop: 'expandIcon' }),
    bool('row', 'Abre pela linha toda', true, { prop: 'expandOnRowClick' }),
    bool('extra', 'Conteúdo no título', false, { prop: 'headerRightContent' }),
    bool('borderless', 'Sem borda'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.all}-${values.mutex}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Collapse <b>guarda grupos de conteúdo</b> para a pessoa ver primeiro os assuntos e abrir o que interessa.</>}
      sections={[
        {
          title: 'O título resume',
          good: { caption: 'Pela pergunta já se sabe se vale abrir.', node: <div className="td-field"><Collapse><Panel header="Qual é o prazo de entrega?">5 dias úteis.</Panel><Panel header="Como faço uma troca?">Em até 30 dias.</Panel></Collapse></div> },
          bad: { caption: 'Títulos genéricos obrigam a abrir um por um.', node: <div className="td-field"><Collapse><Panel header="Informações 1">…</Panel><Panel header="Informações 2">…</Panel></Collapse></div> },
        },
      ]}
      tips={['Deixe no resumo só o essencial; o detalhe fica dentro.', 'A seta precisa deixar claro o que está aberto.', 'Em formulários longos, dá para editar dentro do painel sem sair da página.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Collapse'],
      body: jsx(
        'Collapse',
        [
          raw('all', !v.all, "defaultValue={['prazo']}"),
          raw('all', v.all, 'defaultExpandAll'),
          raw('mutex', v.mutex, 'expandMutex'),
          str('side', v.side, 'left', 'expandIconPlacement'),
          raw('icon', !v.icon, 'expandIcon={false}'),
          raw('row', !v.row, 'expandOnRowClick={false}'),
          raw('borderless', v.borderless, 'borderless'),
          raw('disabled', v.disabled, 'disabled'),
        ],
        lines(
          '<Collapse.Panel value="prazo" header="Qual é o prazo de entrega?">',
          '  Até 5 dias úteis nas capitais.',
          '</Collapse.Panel>',
          [v.extra ? '<Collapse.Panel value="troca" header="Como faço uma troca?" headerRightContent="Novo">' : '<Collapse.Panel value="troca" header="Como faço uma troca?">', 'extra'],
          '  Abra um pedido em até 30 dias.',
          '</Collapse.Panel>',
        ),
      ),
    }),
  props: propTable<CollapseProps>()([
    { name: 'value', type: 'CollapseValue', default: '—', description: 'Painéis abertos (ou defaultValue).' },
    { name: 'expandMutex', type: 'boolean', default: 'false', description: 'Abrir um fecha os outros.' },
    { name: 'defaultExpandAll', type: 'boolean', default: 'false', description: 'Começa aberto.' },
    { name: 'expandIconPlacement', type: "'left' | 'right'", default: "'left'", description: 'Lado da seta.' },
    { name: 'expandIcon', type: 'TNode', default: 'true', description: 'Seta; false esconde.' },
    { name: 'expandOnRowClick', type: 'boolean', default: 'true', description: 'A linha toda abre.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Abriu ou fechou.' },
  ]),
}

export default doc
