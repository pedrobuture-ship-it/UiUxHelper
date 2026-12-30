import { useState } from 'react'
import Toggle, { type ToggleProps } from '@cloudscape-design/components/toggle'
import { flag, jsx, line, propTable, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  const [checked, setChecked] = useState(true)
  return (
    <Toggle
      checked={checked}
      onChange={({ detail }) => setChecked(detail.checked)}
      description={opt(values.description)}
      disabled={values.disabled as boolean}
      readOnly={values.readOnly as boolean}
    >
      {String(values.label)}
    </Toggle>
  )
}

const toggle = (label: string, checked = true) => (
  <Toggle checked={checked} onChange={() => {}}>
    {label}
  </Toggle>
)

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Guardar versões dos arquivos', { prop: 'children' }),
    txt('description', 'Descrição', 'Cada envio cria uma versão nova.'),
    bool('disabled', 'Desativado'),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Liga e desliga algo que passa a valer <b>na hora</b>. Se for preciso explicar os dois estados, como custo ou
          desempenho, use Tiles ou Radio group.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Nomeia o que fica ligado.', node: toggle('Avisos por e-mail') },
          bad: { caption: 'Pergunta não combina com uma chave.', node: toggle('Quer receber e-mails ou não?') },
        },
      ]}
      tips={['Não mude o rótulo conforme o estado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Toggle'],
      extraImports: [useStateImport],
      setup: [line('const [checked, setChecked] = useState(true)'), line('')],
      body: jsx(
        'Toggle',
        [
          { text: 'checked={checked}' },
          { text: 'onChange={({ detail }) => setChecked(detail.checked)}' },
          !!v.description && { key: 'description', text: `description={${JSON.stringify(v.description)}}` },
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<ToggleProps>()([
    { name: 'checked', type: 'boolean', default: '—', description: 'Ligado.' },
    { name: 'onChange', type: '({ detail: { checked } }) => void', default: '—', description: 'Chamado ao alternar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação abaixo.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome sem rótulo visível.' },
  ]),
}

export default doc
