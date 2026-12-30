import { useState } from 'react'
import Checkbox, { type CheckboxProps } from '@cloudscape-design/components/checkbox'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { flag, jsx, line, propTable, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  const [checked, setChecked] = useState(false)
  return (
    <Checkbox
      checked={checked}
      onChange={({ detail }) => setChecked(detail.checked)}
      description={opt(values.description)}
      indeterminate={values.indeterminate as boolean}
      disabled={values.disabled as boolean}
      readOnly={values.readOnly as boolean}
    >
      {String(values.label)}
    </Checkbox>
  )
}

const box = (label: string, checked = false) => (
  <Checkbox checked={checked} onChange={() => {}}>
    {label}
  </Checkbox>
)

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Criptografar as mensagens', { prop: 'children' }),
    txt('description', 'Descrição', 'Usa a chave padrão da conta.'),
    bool('indeterminate', 'Parcial', false, { hint: 'Só para o pai de um grupo com parte marcada.' }),
    bool('disabled', 'Desativado'),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Cada caixa é <b>independente</b>: dá para marcar nenhuma, uma ou várias. Com escolha única, use Radio group; com
          mais de sete opções, Multiselect.
        </>
      }
      sections={[
        {
          title: 'Rótulo afirmativo',
          good: { caption: 'Marcar faz o que o texto diz.', node: box('Enviar avisos por e-mail') },
          bad: { caption: 'Negativa obriga a pensar ao contrário.', node: box('Não desligar os avisos') },
        },
        {
          title: 'Uma linha',
          good: { caption: 'Curto, sem ponto final.', node: box('Guardar histórico') },
          bad: { caption: 'Frase longa e pontuada.', node: box('Eu quero que o sistema guarde o histórico de tudo o que acontecer.') },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Checkbox'],
      extraImports: [useStateImport],
      setup: [line('const [checked, setChecked] = useState(false)'), line('')],
      body: jsx(
        'Checkbox',
        [
          { text: 'checked={checked}' },
          { text: 'onChange={({ detail }) => setChecked(detail.checked)}' },
          !!v.description && { key: 'description', text: `description={${JSON.stringify(v.description)}}` },
          flag('indeterminate', v.indeterminate),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<CheckboxProps>()([
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcado.' },
    { name: 'onChange', type: '({ detail: { checked, indeterminate } }) => void', default: '—', description: 'Chamado ao marcar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação abaixo.' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Estado parcial.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome sem rótulo visível.' },
  ]),
}

export default doc
