import { Button, Tree, type TreeProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { PLACES, PLACES_CODE } from '../data'
import { disabledDoc, example, lines } from '../kit'

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field" style={{ alignSelf: 'start' }}>
    <Tree
      data={PLACES}
      expandAll={v.expand as boolean}
      defaultExpanded={['sul']}
      checkable={v.checkable as boolean}
      checkStrictly={v.strict as boolean}
      activable={v.activable as boolean}
      activeMultiple={v.multiple as boolean}
      expandMutex={v.mutex as boolean}
      line={v.line as boolean}
      hover={v.hover as boolean}
      icon={v.icon as boolean}
      draggable={v.drag as boolean}
      disabled={v.disabled as boolean}
      operations={v.operations ? () => <Button size="small" variant="text">Abrir</Button> : undefined}
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    bool('expand', 'Tudo aberto', false, { prop: 'expandAll' }),
    bool('mutex', 'Um ramo por vez', false, { prop: 'expandMutex' }),
    bool('checkable', 'Caixas de marcar', false, { prop: 'checkable' }),
    bool('strict', 'Pais e filhos separados', false, { prop: 'checkStrictly' }),
    bool('activable', 'Destacar ao clicar', true, { prop: 'activable' }),
    bool('multiple', 'Vários destacados', false, { prop: 'activeMultiple' }),
    bool('line', 'Linhas guia', false, { prop: 'line' }),
    bool('hover', 'Realce no mouse', true, { prop: 'hover' }),
    bool('icon', 'Setas de abrir', true, { prop: 'icon' }),
    bool('operations', 'Ação em cada nó', false, { prop: 'operations' }),
    bool('drag', 'Arrastar', false, { prop: 'draggable' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.expand}-${values.drag}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Tree mostra <b>conteúdo com pais e filhos</b>, que se abre e fecha por ramos.</>}
      sections={[
        {
          title: 'Há hierarquia',
          good: { caption: 'Regiões contêm estados, que contêm cidades.', node: <Tree data={PLACES} defaultExpanded={['sul']} /> },
          bad: { caption: 'Sem níveis, uma lista é mais direta.', node: <Tree data={['Azul', 'Verde', 'Roxo'].map((l) => ({ value: l, label: l }))} /> },
        },
      ]}
      tips={['Em geral a árvore fica à esquerda e comanda o conteúdo à direita.', 'Ações que valem para tudo vão no título ou no rodapé; as de um ramo, no próprio nó.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.operations ? ['Tree', 'Button'] : ['Tree'],
      setup: lines(...PLACES_CODE),
      body: jsx('Tree', [
        line('data={options}'),
        raw('expand', v.expand, 'expandAll'),
        flag('mutex', v.mutex, 'expandMutex'),
        flag('checkable', v.checkable),
        flag('strict', v.strict, 'checkStrictly'),
        flag('activable', v.activable),
        flag('multiple', v.multiple, 'activeMultiple'),
        flag('line', v.line),
        flag('hover', v.hover),
        raw('icon', !v.icon, 'icon={false}'),
        raw('operations', v.operations, 'operations={() => <Button size="small" variant="text">Abrir</Button>}'),
        flag('drag', v.drag, 'draggable'),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TreeProps>()([
    { name: 'data', type: 'TreeOptionData[]', default: '[]', description: 'A árvore.' },
    { name: 'expandAll', type: 'boolean', default: 'false', description: 'Começa aberta.' },
    { name: 'expanded', type: 'TreeNodeValue[]', default: '[]', description: 'Ramos abertos (ou defaultExpanded).' },
    { name: 'expandMutex', type: 'boolean', default: 'false', description: 'Um ramo aberto por nível.' },
    { name: 'checkable', type: 'boolean', default: 'false', description: 'Caixas de marcar.' },
    { name: 'value', type: 'TreeNodeValue[]', default: '[]', description: 'Marcados (ou defaultValue).' },
    { name: 'checkStrictly', type: 'boolean', default: 'false', description: 'Pai não marca os filhos.' },
    { name: 'activable', type: 'boolean', default: 'false', description: 'Destaca o nó clicado.' },
    { name: 'activeMultiple', type: 'boolean', default: 'false', description: 'Vários destaques.' },
    { name: 'line', type: 'TNode', default: 'false', description: 'Linhas que ligam os níveis.' },
    { name: 'icon', type: 'boolean | TNode', default: 'true', description: 'Seta de abrir.' },
    { name: 'operations', type: 'TNode', default: '—', description: 'Ações à direita do nó.' },
    { name: 'draggable', type: 'boolean', default: '—', description: 'Reorganizar arrastando.' },
    { name: 'filter', type: '(node) => boolean', default: '—', description: 'Destaca os que passam.' },
    { name: 'load', type: '(node) => Promise<data[]>', default: '—', description: 'Busca os filhos quando abrir.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Marcou ou desmarcou.' },
  ]),
}

export default doc
