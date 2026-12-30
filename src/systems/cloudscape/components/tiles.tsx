import { useState } from 'react'
import Tiles, { type TilesProps } from '@cloudscape-design/components/tiles'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, useStateImport } from '../kit'

const options = [
  { value: 'simples', label: 'Simples', description: 'Uma máquina, para testes.' },
  { value: 'padrao', label: 'Padrão', description: 'Duas máquinas, com troca automática.' },
  { value: 'global', label: 'Global', description: 'Cópias em várias regiões.' },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string | null>('padrao')
  return (
    <Field values={values}>
      <Tiles
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        columns={values.columns as number}
        readOnly={values.readOnly as boolean}
        items={options.map((o) => ({ ...o, description: values.descriptions ? o.description : undefined, disabled: values.disabled as boolean }))}
      />
    </Field>
  )
}

const tiles = (items: TilesProps.TilesDefinition[]) => <Tiles value={items[0].value} items={items} columns={1} onChange={() => {}} />

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Disponibilidade'),
    range('columns', 'Colunas', 1, [1, 3, 1]),
    bool('descriptions', 'Descrições', true, { prop: 'items' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Como um Radio group, mas cada opção é um <b>bloco</b> com espaço para descrição ou imagem, o que facilita
          comparar. De duas a sete opções.
        </>
      }
      sections={[
        {
          title: 'Consistência',
          good: { caption: 'Todos têm descrição, com a mesma estrutura.', node: tiles([{ value: 'a', label: 'Diário', description: 'Um envio por dia.' }, { value: 'b', label: 'Semanal', description: 'Um envio por semana.' }]) },
          bad: { caption: 'Só um bloco explicado parece o "certo".', node: tiles([{ value: 'a', label: 'Diário', description: 'A opção que quase todo mundo escolhe porque é prática.' }, { value: 'b', label: 'Semanal' }]) },
        },
      ]}
      tips={['Rótulos em uma linha, sem pontuação no fim.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Tiles'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState<string | null>('padrao')"), line('')],
      body: inField(
        v,
        jsx('Tiles', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          num('columns', v.columns),
          flag('readOnly', v.readOnly),
          { key: 'descriptions', text: 'items={[' },
          { key: v.disabled ? 'disabled' : 'descriptions', text: `  { value: 'simples', label: 'Simples'${v.descriptions ? ", description: 'Uma máquina, para testes.'" : ''}${v.disabled ? ', disabled: true' : ''} },` },
          { key: v.disabled ? 'disabled' : 'descriptions', text: `  { value: 'padrao', label: 'Padrão'${v.descriptions ? ", description: 'Duas máquinas.'" : ''}${v.disabled ? ', disabled: true' : ''} },` },
          { text: ']}' },
        ]),
      ),
    }),
  props: propTable<TilesProps>()([
    { name: 'value', type: 'string | null', default: '—', description: 'Bloco escolhido.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Nova escolha.' },
    { name: 'items', type: 'ReadonlyArray<{ value; label; description; image; disabled }>', default: '—', description: 'Os blocos.' },
    { name: 'columns', type: 'number', default: '—', description: 'Colunas; sem valor, ajusta à largura.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Somente leitura.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do grupo sem FormField.' },
  ]),
}

export default doc
