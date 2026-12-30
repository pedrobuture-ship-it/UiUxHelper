import { useState } from 'react'
import { ListInput, type ListInputProps } from '@astryxdesign/core/ListInput'
import { pixel, proportional } from '@astryxdesign/core/Table'
import { TextInput } from '@astryxdesign/core/TextInput'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, statusControls, statusLine, statusProp, useStateImport } from '../kit'

interface Guest {
  id: number
  nome: string
  email: string
}

let next = 3

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<Guest[]>([{ id: 1, nome: 'Ana', email: 'ana@exemplo.com.br' }, { id: 2, nome: '', email: '' }])
  return (
    <div style={{ width: '100%', maxWidth: 680 }}>
      <ListInput<Guest>
        label="Convidados"
        itemName="convidado"
        value={value}
        onChange={setValue}
        getItemKey={(g) => g.id}
        createItem={() => ({ id: next++, nome: '', email: '' })}
        maxItems={Number(values.maxItems)}
        isDisabled={values.isDisabled as boolean}
        isLoading={values.isLoading as boolean}
        status={statusProp(values)}
        columns={[
          { key: 'nome', header: 'Nome', width: proportional(1), renderInput: ({ item, updateItem, label, isLabelHidden, isDisabled }) => <TextInput label={label} isLabelHidden={isLabelHidden} isDisabled={isDisabled} value={item.nome} onChange={(nome) => updateItem({ ...item, nome })} /> },
          { key: 'email', header: 'E-mail', width: values.wide ? proportional(2) : pixel(160), renderInput: ({ item, updateItem, label, isLabelHidden, isDisabled }) => <TextInput label={label} isLabelHidden={isLabelHidden} isDisabled={isDisabled} type="email" value={item.email} onChange={(email) => updateItem({ ...item, email })} /> },
        ]}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('maxItems', 'Máximo de linhas', 5, [2, 8, 1]),
    bool('wide', 'E-mail mais largo', true, { prop: 'columns[].width' }),
    bool('isLoading', 'Ocupado'),
    bool('isDisabled', 'Desativado'),
    ...statusControls,
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ListInput edita uma <b>pequena lista de registros</b> com os mesmos campos em cada linha, com adicionar e remover embutidos.</>}
      sections={[
        {
          title: 'O que cabe',
          good: { caption: 'Convidados, links, variáveis: poucas linhas, poucos campos.', node: <div>Nome · E-mail · 🗑 &nbsp;+ Adicionar convidado</div> },
          bad: { caption: 'Centenas de registros pedem uma tabela com edição.', node: <div>1.248 produtos em linhas editáveis</div> },
        },
      ]}
      tips={['getItemKey precisa ser estável, ou o foco se perde.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ListInput', 'TextInput'],
      extraImports: [useStateImport, '', 'type Guest = { id: number; nome: string }'],
      setup: ["const [value, setValue] = useState<Guest[]>([{ id: 1, nome: '' }])", ''],
      body: jsx('ListInput<Guest>', [
        line('label="Convidados"'),
        line('itemName="convidado"'),
        line('value={value}'),
        line('onChange={setValue}'),
        line('getItemKey={(g) => g.id}'),
        line('createItem={() => ({ id: Date.now(), nome: \'\' })}'),
        num('maxItems', v.maxItems),
        flag('isLoading', v.isLoading),
        flag('isDisabled', v.isDisabled),
        statusLine(v),
        line('columns={['),
        line("  { key: 'nome', header: 'Nome', renderInput: ({ item, updateItem, label, isLabelHidden }) => ("),
        line('    <TextInput label={label} isLabelHidden={isLabelHidden} value={item.nome} onChange={(nome) => updateItem({ ...item, nome })} />'),
        line('  ) },'),
        line(']}'),
      ]).map((l) => (l.text === '</ListInput<Guest>>' ? { ...l, text: '</ListInput>' } : l)),
    }),
  props: propTable<ListInputProps<Guest>>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome da coleção.' },
    { name: 'value', type: 'T[]', default: '—', description: 'Registros.' },
    { name: 'onChange', type: '(next, change) => void', default: '—', description: 'Chamado ao adicionar, mudar ou remover.' },
    { name: 'getItemKey', type: '(item) => Key', default: '—', description: 'Chave estável.' },
    { name: 'createItem', type: '() => T', default: '—', description: 'Registro novo.' },
    { name: 'columns', type: 'ListInputColumn<T>[]', default: '—', description: 'key, header, width e renderInput.' },
    { name: 'itemName', type: 'string', default: '—', description: 'Nome de cada registro, usado nos botões.' },
    { name: 'maxItems', type: 'number', default: '—', description: 'Limite.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Ocupado.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
    { name: 'status', type: '{ type, message }', default: '—', description: 'Validação da lista.' },
  ]),
}

export default doc
