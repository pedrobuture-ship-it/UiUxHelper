import { TreeSelect, type TreeSelectProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, lines, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const treeData = [
  {
    value: 'comercial',
    title: 'Comercial',
    children: [
      { value: 'vendas', title: 'Vendas' },
      { value: 'suporte', title: 'Suporte' },
    ],
  },
  {
    value: 'operacoes',
    title: 'Operações',
    children: [
      { value: 'estoque', title: 'Estoque' },
      { value: 'entregas', title: 'Entregas' },
    ],
  },
]

const doc: ComponentDoc = {
  controls: [
    bool('treeCheckable', 'Caixas de seleção', false, { hint: 'Marcar o pai marca os filhos.' }),
    bool('multiple', 'Várias escolhas', false),
    bool('showSearch', 'Busca'),
    bool('expandAll', 'Abrir tudo', true, { prop: 'treeDefaultExpandAll' }),
    bool('treeLine', 'Linhas da árvore'),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('allowClear', 'Botão de limpar'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <TreeSelect
      key={`${v.treeCheckable}-${v.multiple}-${v.expandAll}`}
      className="an-field"
      aria-label="Setor"
      placeholder="Escolha o setor"
      treeData={treeData}
      defaultValue={v.multiple || v.treeCheckable ? ['vendas'] : 'vendas'}
      treeCheckable={v.treeCheckable as boolean}
      multiple={v.multiple as boolean}
      showSearch={v.showSearch ? { treeNodeFilterProp: 'title' } : false}
      treeDefaultExpandAll={v.expandAll as boolean}
      treeLine={v.treeLine as boolean}
      size={v.size as Size}
      variant={v.variant as FieldVariant}
      status={(v.status || undefined) as TreeSelectProps['status']}
      allowClear={v.allowClear as boolean}
      disabled={v.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Um Select cujas opções são uma <b>árvore</b>: setores, categorias, pastas.</>}
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'A árvore mostra a que área o setor pertence.', node: <TreeSelect aria-label="Setor" treeData={treeData} defaultValue="estoque" style={{ width: 200 }} treeDefaultExpandAll /> },
          bad: { caption: 'Lista plana não pede árvore.', node: <TreeSelect aria-label="Turno" defaultValue="m" style={{ width: 200 }} treeData={[{ value: 'm', title: 'Manhã' }, { value: 't', title: 'Tarde' }]} /> },
        },
      ]}
      tips={['Árvores grandes pedem busca.', 'showCheckedStrategy decide se o valor traz o pai ou os filhos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TreeSelect'],
      setup: lines("const treeData = [{ value: 'comercial', title: 'Comercial', children: [{ value: 'vendas', title: 'Vendas' }] }]", ''),
      body: jsx('TreeSelect', [
        line('aria-label="Setor"'),
        line('treeData={treeData}'),
        line(v.multiple || v.treeCheckable ? "defaultValue={['vendas']}" : 'defaultValue="vendas"', 'multiple'),
        flag('treeCheckable', v.treeCheckable),
        flag('multiple', v.multiple),
        !!v.showSearch && { key: 'showSearch', text: "showSearch={{ treeNodeFilterProp: 'title' }}" },
        flag('expandAll', v.expandAll, 'treeDefaultExpandAll'),
        flag('treeLine', v.treeLine),
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('allowClear', v.allowClear),
        flag('disabled', v.disabled),
        line('style={{ width: 260 }}'),
      ]),
    }),
  props: propTable<TreeSelectProps>()([
    { name: 'treeData', type: '{ value, title, children, disabled }[]', default: '[]', description: 'A árvore.' },
    { name: 'value', type: 'string | string[]', default: '—', description: 'Escolha controlada.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Várias escolhas.' },
    { name: 'treeCheckable', type: 'boolean', default: 'false', description: 'Caixas nos nós.' },
    { name: 'showCheckedStrategy', type: 'SHOW_ALL | SHOW_PARENT | SHOW_CHILD', default: 'SHOW_CHILD', description: 'O que vai no valor.' },
    { name: 'showSearch', type: 'boolean | objeto', default: '—', description: 'Busca.' },
    { name: 'treeDefaultExpandAll', type: 'boolean', default: 'false', description: 'Começa aberta.' },
    { name: 'treeLine', type: 'boolean | { showLeafIcon }', default: 'false', description: 'Linhas guia.' },
    { name: 'loadData', type: '(nó) => Promise', default: '—', description: 'Carga sob demanda.' },
    { name: 'onChange', type: '(value, label, extra) => void', default: '—', description: 'Mudou a escolha.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
