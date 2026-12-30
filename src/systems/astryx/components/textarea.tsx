import { useState } from 'react'
import { TextArea, type TextAreaProps } from '@astryxdesign/core/TextArea'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <div className="ax-wide">
      <TextArea
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        rows={Number(values.rows)}
        maxLength={Number(values.maxLength) || undefined}
        isLoading={values.isLoading as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('O que aconteceu?', 'Conte com suas palavras.'),
    range('rows', 'Linhas', 3, [2, 8, 1]),
    range('maxLength', 'Limite de caracteres', 200, [0, 500, 50], { hint: '0 = sem limite.' }),
    sizes(),
    bool('isLoading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>TextArea recebe <b>texto longo</b>: comentários, descrições, mensagens.</>}
      sections={[
        {
          title: 'Limite',
          good: { caption: 'O contador avisa antes de enviar.', node: <TextArea label="Resumo" rows={2} maxLength={120} value="Pedido entregue com atraso." onChange={() => {}} /> },
          bad: { caption: 'Campo de uma linha para um nome pede TextInput.', node: <TextArea label="Nome" rows={3} value="" onChange={() => {}} /> },
        },
      ]}
      tips={['A altura vem de rows, não de size.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextArea'],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('')", ''],
      body: jsx('TextArea', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        num('rows', v.rows, 3),
        num('maxLength', v.maxLength, 0),
        v.size !== 'md' && line(`size="${v.size}"`, 'size'),
        flag('isLoading', v.isLoading),
      ]),
    }),
  props: propTable<TextAreaProps>()([
    ...fieldDocs,
    { name: 'value', type: 'string', default: '—', description: 'Valor (controlado).' },
    { name: 'onChange', type: '(value, event) => void', default: '—', description: 'Chamado a cada mudança.' },
    { name: 'rows', type: 'number', default: '3', description: 'Linhas visíveis.' },
    { name: 'maxLength', type: 'number', default: '—', description: 'Limite, contado em caracteres percebidos, com contador.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Espaço interno.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
  ]),
}

export default doc
