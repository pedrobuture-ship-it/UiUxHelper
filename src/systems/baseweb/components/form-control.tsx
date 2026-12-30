import { useState } from 'react'
import { FormControl, type FormControlProps } from 'baseui/form-control'
import { Input } from 'baseui/input'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('Rua das Flores')
  return (
    <div style={{ width: 300 }}>
      <FormControl
        label={String(values.label) || undefined}
        caption={String(values.caption) || undefined}
        error={values.status === 'error' ? 'Informe o número do endereço' : undefined}
        positive={values.status === 'positive' ? 'Endereço encontrado' : undefined}
        counter={values.counter ? { length: value.length, maxLength: 40 } : undefined}
        disabled={values.disabled as boolean}
      >
        <Input value={value} onChange={(e) => setValue(e.currentTarget.value)} />
      </FormControl>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Endereço de partida'),
    txt('caption', 'Legenda', 'Rua e número'),
    choice('status', 'Validação', 'none', [['none', 'Nenhuma'], ['error', 'Erro'], ['positive', 'Certo']], { prop: 'error / positive' }),
    bool('counter', 'Contador'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="FormControl é a moldura de um campo: rótulo, legenda e mensagem, ligados ao controle."
      tips={['Todo campo tem rótulo visível.', 'A mensagem de erro diz como consertar.', 'O estado de erro ou de acerto é repassado ao campo de dentro.']}
    />
  ),
  code: (v) =>
    example({
      from: 'form-control',
      imports: ['FormControl'],
      extraImports: [from('input', 'Input')],
      body: jsx(
        'FormControl',
        [
          str('label', v.label, ''),
          str('caption', v.caption, ''),
          v.status === 'error' && { key: 'status', text: 'error="Informe o número do endereço"' },
          v.status === 'positive' && { key: 'status', text: 'positive="Endereço encontrado"' },
          !!v.counter && { key: 'counter', text: 'counter={{ length: 14, maxLength: 40 }}' },
          flag('disabled', v.disabled),
        ],
        [line('<Input />')],
      ),
    }),
  props: propTable<FormControlProps>()([
    { name: 'label', type: 'nó', default: '—', description: 'Rótulo.' },
    { name: 'caption', type: 'nó', default: '—', description: 'Ajuda, abaixo do campo.' },
    { name: 'error', type: 'nó', default: '—', description: 'Mensagem de erro.' },
    { name: 'positive', type: 'nó', default: '—', description: 'Mensagem de acerto.' },
    { name: 'counter', type: 'boolean | { length, maxLength }', default: '—', description: 'Contagem de caracteres.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o conjunto.' },
  ]),
}
export default doc
