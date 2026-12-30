import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { InputGroup, InputGroupText, type InputGroupProps } from '@astryxdesign/core/InputGroup'
import { TextInput } from '@astryxdesign/core/TextInput'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('minha-loja')
  return (
    <div className="ax-wide">
      <InputGroup {...fieldProps(values)} size={values.size as Size}>
        {values.addon !== 'button' && <InputGroupText>https://</InputGroupText>}
        <TextInput label="Endereço" isLabelHidden value={value} onChange={setValue} />
        {values.addon === 'button' ? <Button label="Copiar" /> : <InputGroupText>.exemplo.com.br</InputGroupText>}
      </InputGroup>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Endereço da loja'),
    choice('addon', 'Acessório', 'text', [['text', 'Textos'], ['button', 'Botão']], { prop: 'children' }),
    sizes(),
    bool('hint', 'Ajuda no rótulo', false, { prop: 'labelTooltip' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>InputGroup une um campo a um <b>prefixo, sufixo ou botão</b> numa peça só.</>}
      sections={[
        {
          title: 'Prefixo fixo',
          good: {
            caption: 'O que não muda fica fora do que se digita.',
            node: (
              <InputGroup label="Preço">
                <InputGroupText>R$</InputGroupText>
                <TextInput label="Preço" isLabelHidden value="49,90" onChange={() => {}} />
              </InputGroup>
            ),
          },
          bad: { caption: 'Pedir para digitar o "R$" gera valores em formatos diferentes.', node: <TextInput label="Preço (com R$)" value="R$49.9" onChange={() => {}} /> },
        },
      ]}
      tips={['O tamanho do grupo vale para os filhos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['InputGroup', 'InputGroupText', 'TextInput', ...(v.addon === 'button' ? ['Button'] : [])],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('minha-loja')", ''],
      body: jsx(
        'InputGroup',
        [...fieldLines(v), v.size !== 'md' && line(`size="${v.size}"`, 'size'), flag('hint', v.hint, 'labelTooltip="Só letras, números e hífen."')],
        [
          v.addon === 'button' ? null : line('<InputGroupText>https://</InputGroupText>', 'addon'),
          line('<TextInput label="Endereço" isLabelHidden value={value} onChange={setValue} />'),
          line(v.addon === 'button' ? '<Button label="Copiar" />' : '<InputGroupText>.exemplo.com.br</InputGroupText>', 'addon'),
        ].filter((l) => l !== null),
      ),
    }),
  props: propTable<InputGroupProps>()([
    ...fieldDocs,
    { name: 'children', type: 'ReactNode', default: '—', description: 'InputGroupText, Button e um campo compatível.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho dos filhos.' },
    { name: 'labelTooltip', type: 'string', default: '—', description: 'Ajuda no rótulo.' },
  ]),
}

export default doc
