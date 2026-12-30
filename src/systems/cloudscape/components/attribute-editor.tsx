import { useState } from 'react'
import AttributeEditor, { type AttributeEditorProps } from '@cloudscape-design/components/attribute-editor'
import Input from '@cloudscape-design/components/input'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

interface Pair {
  key: string
  value: string
}

function Demo({ values }: { values: Values }) {
  const [items, setItems] = useState<Pair[]>([{ key: 'ambiente', value: 'producao' }])
  const set = (index: number, field: keyof Pair, text: string) => setItems((list) => list.map((p, i) => (i === index ? { ...p, [field]: text } : p)))
  return (
    <div className="cs-wide">
      <AttributeEditor
        items={items}
        addButtonText={String(values.addText)}
        removeButtonText="Remover"
        removeButtonAriaLabel={(item) => `Remover ${item.key}`}
        onAddButtonClick={() => setItems([...items, { key: '', value: '' }])}
        onRemoveButtonClick={({ detail }) => setItems(items.filter((_, i) => i !== detail.itemIndex))}
        disableAddButton={!!values.limit && items.length >= 3}
        hideAddButton={values.hideAdd as boolean}
        additionalInfo={values.limit ? `Até 3 variáveis (${3 - items.length} restantes).` : undefined}
        empty="Nenhuma variável."
        definition={[
          { label: 'Nome', control: (item, i) => <Input value={item.key} placeholder="nome" onChange={({ detail }) => set(i, 'key', detail.value)} /> },
          {
            label: 'Valor',
            control: (item, i) => <Input value={item.value} placeholder="valor" onChange={({ detail }) => set(i, 'value', detail.value)} />,
            errorText: values.validate ? (item) => (item.value ? null : 'Informe um valor.') : undefined,
          },
        ]}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('addText', 'Texto de adicionar', 'Adicionar variável', { prop: 'addButtonText' }),
    bool('limit', 'Limite de 3 linhas', false, { prop: 'disableAddButton' }),
    bool('validate', 'Validar valor vazio', false, { prop: 'definition' }),
    bool('hideAdd', 'Sem botão de adicionar', false, { prop: 'hideAddButton' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Lista <b>editável de pares</b> nas telas de criar e editar. Cada linha entra e sai por ação da pessoa.
        </>
      }
      sections={[
        {
          title: 'Limite',
          good: { caption: 'Botão desativado com o motivo escrito.', node: <Demo values={{ addText: 'Adicionar', limit: true }} /> },
          bad: { caption: 'Sem botão e sem explicação.', node: <Demo values={{ addText: 'Adicionar', hideAdd: true }} /> },
        },
      ]}
      tips={['Dê um label a cada coluna: ele nomeia o campo para o leitor de tela.', 'Para tags de recursos, use Tag editor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AttributeEditor', 'Input'],
      extraImports: [useStateImport],
      setup: ["const [items, setItems] = useState([{ key: 'ambiente', value: 'producao' }])", ''],
      body: [
        '<AttributeEditor',
        '  items={items}',
        line(`  addButtonText={${JSON.stringify(v.addText)}}`, 'addText'),
        '  removeButtonText="Remover"',
        "  onAddButtonClick={() => setItems([...items, { key: '', value: '' }])}",
        '  onRemoveButtonClick={({ detail }) => setItems(items.filter((_, i) => i !== detail.itemIndex))}',
        on('limit', v.limit, '  disableAddButton={items.length >= 3}'),
        on('limit', v.limit, '  additionalInfo="Até 3 variáveis."'),
        on('hideAdd', v.hideAdd, '  hideAddButton'),
        '  definition={[',
        "    { label: 'Nome', control: (item) => <Input value={item.key} readOnly /> },",
        v.validate
          ? line("    { label: 'Valor', control: (item) => <Input value={item.value} readOnly />, errorText: (item) => (item.value ? null : 'Informe um valor.') },", 'validate')
          : "    { label: 'Valor', control: (item) => <Input value={item.value} readOnly /> },",
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<AttributeEditorProps<Pair>>()([
    { name: 'items', type: 'ReadonlyArray<T>', default: '[]', description: 'As linhas.' },
    { name: 'definition', type: 'ReadonlyArray<{ label; control; errorText; constraintText }>', default: '—', description: 'As colunas.' },
    { name: 'addButtonText', type: 'string', default: '—', description: 'Texto de adicionar.' },
    { name: 'removeButtonText', type: 'string', default: '—', description: 'Texto de remover.' },
    { name: 'onAddButtonClick', type: '() => void', default: '—', description: 'Pedido de nova linha.' },
    { name: 'onRemoveButtonClick', type: '({ detail: { itemIndex } }) => void', default: '—', description: 'Pedido de remoção.' },
    { name: 'disableAddButton', type: 'boolean', default: '—', description: 'Bloqueia novas linhas.' },
    { name: 'hideAddButton', type: 'boolean', default: '—', description: 'Esconde o botão.' },
    { name: 'additionalInfo', type: 'ReactNode', default: '—', description: 'Texto abaixo, como o limite.' },
    { name: 'empty', type: 'ReactNode', default: '—', description: 'Sem linhas.' },
  ]),
}

export default doc
